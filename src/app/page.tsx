'use client';

import React, { useState, useCallback, useEffect } from 'react';
import type { WalletState, AppStep, ToastMessage } from '@/types';
import {
  createWallet,
  importWalletFromMnemonic,
  getBalance,
  sendETH,
  shortenAddress,
  getTxExplorerUrl,
  getAddressExplorerUrl,
  NETWORK_NAME,
} from '@/lib/wallet';
import Header from '@/components/Header';
import WelcomeScreen from '@/components/WelcomeScreen';
import WalletCreate from '@/components/WalletCreate';
import WalletImport from '@/components/WalletImport';
import WalletDashboard from '@/components/WalletDashboard';
import SendTransaction from '@/components/SendTransaction';
import SecurityChecklistModal from '@/components/SecurityChecklistModal';
import SecurityEducation from '@/components/SecurityEducation';
import Toast from '@/components/Toast';

export default function Home() {
  const [step, setStep] = useState<AppStep>('welcome');
  const [wallet, setWallet] = useState<WalletState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [securityModal, setSecurityModal] = useState<{
    open: boolean;
    action: string;
    onConfirm: () => void;
  }>({ open: false, action: '', onConfirm: () => {} });
  const [showEducation, setShowEducation] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Add toast notification
  const addToast = useCallback((type: ToastMessage['type'], title: string, message: string) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    // Auto remove after 8 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 8000);
  }, []);

  // Remove toast
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Request security check before action
  const requestSecurityCheck = useCallback((action: string, onConfirm: () => void) => {
    setSecurityModal({ open: true, action, onConfirm });
  }, []);

  // Handle create wallet
  const handleCreateWallet = useCallback(() => {
    requestSecurityCheck('create_wallet', () => {
      try {
        const result = createWallet();
        const newWallet: WalletState = {
          address: result.address,
          mnemonic: result.mnemonic,
          privateKey: result.privateKey,
          balance: '0',
          network: NETWORK_NAME,
        };
        // Store in sessionStorage (cleared on tab close)
        sessionStorage.setItem('shieldvault_wallet', JSON.stringify(newWallet));
        setWallet(newWallet);
        setStep('create');
        addToast('success', '钱包已创建', '请务必安全备份您的助记词');
      } catch (error: any) {
        addToast('error', '创建失败', error.message || '钱包创建过程中出错');
      }
    });
  }, [requestSecurityCheck, addToast]);

  // Handle import wallet
  const handleImportWallet = useCallback((mnemonic: string) => {
    requestSecurityCheck('import_wallet', () => {
      try {
        const result = importWalletFromMnemonic(mnemonic);
        const importedWallet: WalletState = {
          address: result.address,
          mnemonic: mnemonic.trim(),
          privateKey: result.privateKey,
          balance: '0',
          network: NETWORK_NAME,
        };
        sessionStorage.setItem('shieldvault_wallet', JSON.stringify(importedWallet));
        setWallet(importedWallet);
        setStep('dashboard');
        addToast('success', '钱包已导入', `地址: ${shortenAddress(result.address)}`);
        // Fetch balance
        fetchBalance(result.address);
      } catch (error: any) {
        addToast('error', '导入失败', error.message || '助记词无效，请检查后重试');
      }
    });
  }, [requestSecurityCheck, addToast]);

  // Fetch balance
  const fetchBalance = useCallback(async (address?: string) => {
    const targetAddress = address || wallet?.address;
    if (!targetAddress) return;

    try {
      const balance = await getBalance(targetAddress);
      setWallet((prev) => prev ? { ...prev, balance } : null);
      addToast('info', '余额已更新', `${balance} ETH (${NETWORK_NAME})`);
    } catch (error: any) {
      addToast('warning', '余额查询失败', '请检查网络连接后重试');
    }
  }, [wallet, addToast]);

  // Handle send transaction
  const handleSendTransaction = useCallback(async (toAddress: string, amount: string) => {
    if (!wallet) return;

    requestSecurityCheck('send_transaction', async () => {
      setIsSending(true);
      try {
        const result = await sendETH(wallet.privateKey, toAddress, amount);
        addToast('success', '交易已发送', `Hash: ${shortenAddress(result.hash, 10)}`);
        // Refresh balance after a delay
        setTimeout(() => fetchBalance(), 5000);
        setStep('dashboard');
      } catch (error: any) {
        addToast('error', '交易失败', error.message || '发送交易时出错');
      } finally {
        setIsSending(false);
      }
    });
  }, [wallet, requestSecurityCheck, addToast, fetchBalance]);

  // Handle disconnect
  const handleDisconnect = useCallback(() => {
    requestSecurityCheck('disconnect_wallet', () => {
      sessionStorage.removeItem('shieldvault_wallet');
      setWallet(null);
      setStep('welcome');
      addToast('info', '钱包已断开', '本地数据已清除');
    });
  }, [requestSecurityCheck, addToast]);

  // Confirm backup
  const handleConfirmBackup = useCallback(() => {
    setStep('dashboard');
    addToast('success', '钱包就绪', '您可以查看余额和进行测试网转账');
    fetchBalance();
  }, [addToast, fetchBalance]);

  // Load wallet from sessionStorage on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('shieldvault_wallet');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as WalletState;
        setWallet(parsed);
        setStep('dashboard');
        fetchBalance(parsed.address);
      } catch {
        sessionStorage.removeItem('shieldvault_wallet');
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <Header
          wallet={wallet}
          onDisconnect={handleDisconnect}
          onShowEducation={() => setShowEducation(true)}
        />

        <main className="max-w-5xl mx-auto px-4 py-6">
          {/* Global testnet banner */}
          <div className="mb-6 p-3 rounded-xl bg-shield-900/20 border border-shield-500/20 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-shield-400 animate-pulse flex-shrink-0" />
            <p className="text-shield-300 text-xs">
              测试网模式 / Testnet Mode — 所有操作在 Sepolia 测试网执行，不涉及真实资产
            </p>
          </div>

          {step === 'welcome' && (
            <WelcomeScreen
              onCreateWallet={handleCreateWallet}
              onImportWallet={() => setStep('import')}
            />
          )}

          {step === 'create' && wallet && (
            <WalletCreate
              wallet={wallet}
              onConfirmBackup={handleConfirmBackup}
            />
          )}

          {step === 'import' && (
            <WalletImport
              onImport={handleImportWallet}
              onBack={() => setStep('welcome')}
            />
          )}

          {step === 'dashboard' && wallet && (
            <WalletDashboard
              wallet={wallet}
              onRefreshBalance={() => fetchBalance()}
              onSend={() => setStep('send')}
              onDisconnect={handleDisconnect}
            />
          )}

          {step === 'send' && wallet && (
            <SendTransaction
              wallet={wallet}
              onSend={handleSendTransaction}
              onBack={() => setStep('dashboard')}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-dark-800 mt-12">
          <div className="max-w-5xl mx-auto px-4 py-6 text-center">
            <p className="text-dark-500 text-sm">
              盾链 ShieldVault — imToken 10周年 AI共创活动作品
            </p>
            <p className="text-dark-600 text-xs mt-1">
              Your Digital World, Under Your Control
            </p>
            <p className="text-dark-700 text-xs mt-2">
              参考材料：Token Core (github.com/consenlabs/token-core-monorepo) · Token UI (github.com/consenlabs/token-ui)
            </p>
          </div>
        </footer>
      </div>

      {/* Security Checklist Modal */}
      <SecurityChecklistModal
        isOpen={securityModal.open}
        action={securityModal.action}
        onConfirm={() => {
          const callback = securityModal.onConfirm;
          setSecurityModal({ open: false, action: '', onConfirm: () => {} });
          callback();
        }}
        onCancel={() => setSecurityModal({ open: false, action: '', onConfirm: () => {} })}
      />

      {/* Security Education Modal */}
      {showEducation && (
        <SecurityEducation onClose={() => setShowEducation(false)} />
      )}

      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>

      {/* Sending overlay */}
      {isSending && (
        <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center">
          <div className="p-8 rounded-2xl bg-dark-900 border border-dark-700 shadow-2xl text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full border-2 border-shield-400 border-t-transparent animate-spin" />
            <p className="text-dark-200 font-medium">交易发送中...</p>
            <p className="text-dark-500 text-sm mt-1">请在钱包中确认交易</p>
          </div>
        </div>
      )}
    </div>
  );
}
