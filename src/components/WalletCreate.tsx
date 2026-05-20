'use client';

import React, { useState } from 'react';
import type { WalletState } from '@/types';

interface WalletCreateProps {
  wallet: WalletState;
  onConfirmBackup: () => void;
}

export default function WalletCreate({ wallet, onConfirmBackup }: WalletCreateProps) {
  const [step, setStep] = useState<'show' | 'verify' | 'done'>('show');
  const [confirmedRead, setConfirmedRead] = useState(false);
  const [confirmedBackup, setConfirmedBackup] = useState(false);
  const [confirmedOffline, setConfirmedOffline] = useState(false);

  const mnemonicWords = wallet.mnemonic.split(' ');

  return (
    <div className="max-w-2xl mx-auto py-8">
      {/* Warning banner */}
      <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-500/40">
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 text-red-400 flex-shrink-0 security-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-red-300 font-semibold">重要安全提示 / Critical Security Warning</p>
            <p className="text-red-400/80 text-sm mt-1">
              助记词是恢复钱包的唯一凭证！任何获得助记词的人都可以完全控制您的资产。
              请务必将助记词抄写在纸上并妥善保管，绝不要截图、拍照或通过网络传输。
            </p>
          </div>
        </div>
      </div>

      {step === 'show' && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold gradient-text mb-2">备份助记词</h2>
            <p className="text-dark-400">请将以下12个单词按顺序抄写在纸上</p>
          </div>

          {/* Mnemonic display */}
          <div className="p-6 rounded-xl bg-dark-900/80 border border-dark-700 shield-glow">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {mnemonicWords.map((word, index) => (
                <div key={index} className="mnemonic-chip flex items-center gap-2">
                  <span className="text-dark-500 text-xs">{index + 1}.</span>
                  <span className="text-dark-100 font-medium">{word}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Security tips */}
          <div className="p-4 rounded-xl bg-dark-800/50 border border-dark-700">
            <h3 className="text-sm font-semibold text-dark-300 mb-3 flex items-center gap-2">
              <svg className="w-4 h-4 text-shield-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
              安全备份建议
            </h3>
            <ul className="space-y-2 text-xs text-dark-400">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                使用纸笔抄写助记词，存放在安全的地方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                考虑使用金属助记词板防火防水
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                绝不截图、拍照或复制到剪贴板
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                绝不通过网络、邮件或聊天工具发送
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                绝不在任何网站输入助记词
              </li>
            </ul>
          </div>

          {/* Confirmation checkboxes */}
          <div className="space-y-3">
            <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer hover:border-dark-700 transition-colors">
              <input
                type="checkbox"
                checked={confirmedRead}
                onChange={(e) => setConfirmedRead(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
              />
              <span className="text-sm text-dark-300">
                我已阅读并理解助记词的重要性 / I understand the importance of my mnemonic phrase
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer hover:border-dark-700 transition-colors">
              <input
                type="checkbox"
                checked={confirmedBackup}
                onChange={(e) => setConfirmedBackup(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
              />
              <span className="text-sm text-dark-300">
                我已将助记词安全备份到离线介质 / I have backed up my mnemonic phrase offline
              </span>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer hover:border-dark-700 transition-colors">
              <input
                type="checkbox"
                checked={confirmedOffline}
                onChange={(e) => setConfirmedOffline(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
              />
              <span className="text-sm text-dark-300">
                我理解丢失助记词将无法恢复钱包 / I understand losing my mnemonic means losing my wallet
              </span>
            </label>
          </div>

          <button
            onClick={() => setStep('verify')}
            disabled={!confirmedRead || !confirmedBackup || !confirmedOffline}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:from-shield-500 hover:to-vault-500 transition-all"
          >
            我已安全备份，继续
          </button>
        </div>
      )}

      {step === 'verify' && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold gradient-text mb-2">确认助记词</h2>
            <p className="text-dark-400">请确认您已正确备份助记词</p>
          </div>

          <div className="p-6 rounded-xl bg-dark-900/80 border border-dark-700">
            <p className="text-dark-400 text-sm mb-4">
              您的钱包地址已生成：
            </p>
            <div className="p-3 rounded-lg bg-dark-800 border border-dark-700 font-mono text-sm text-shield-300 break-all">
              {wallet.address}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-yellow-900/20 border border-yellow-700/30">
            <p className="text-yellow-300 text-sm">
              请确保您已在安全的离线环境中备份了助记词。此页面关闭后，助记词将仅存在于您的备份中。
            </p>
          </div>

          <button
            onClick={onConfirmBackup}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold hover:from-shield-500 hover:to-vault-500 transition-all"
          >
            确认备份完成，进入钱包
          </button>

          <button
            onClick={() => setStep('show')}
            className="w-full py-2 text-sm text-dark-400 hover:text-dark-300 transition-colors"
          >
            返回查看助记词
          </button>
        </div>
      )}
    </div>
  );
}
