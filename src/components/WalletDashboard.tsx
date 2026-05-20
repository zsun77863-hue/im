'use client';

import React from 'react';
import type { WalletState } from '@/types';
import { shortenAddress, getAddressExplorerUrl, EXPLORER_URL } from '@/lib/wallet';

interface WalletDashboardProps {
  wallet: WalletState;
  onRefreshBalance: () => void;
  onSend: () => void;
  onDisconnect: () => void;
}

export default function WalletDashboard({ wallet, onRefreshBalance, onSend, onDisconnect }: WalletDashboardProps) {
  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6">
      {/* Wallet card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-dark-900 to-dark-800 border border-dark-700 shield-glow-strong">
        {/* Network badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-shield-500/15 text-shield-300 text-xs border border-shield-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            {wallet.network}
          </span>
          <span className="text-dark-600 text-xs">ETH</span>
        </div>

        {/* Balance */}
        <div className="mb-6">
          <p className="text-dark-500 text-sm mb-1">余额 / Balance</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-dark-50">
              {parseFloat(wallet.balance).toFixed(6)}
            </span>
            <span className="text-dark-400 text-lg">ETH</span>
          </div>
          <p className="text-dark-600 text-xs mt-1">测试网代币，无真实价值</p>
        </div>

        {/* Address */}
        <div className="p-3 rounded-xl bg-dark-950/50 border border-dark-700">
          <p className="text-dark-500 text-xs mb-1">钱包地址 / Address</p>
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-dark-200">{shortenAddress(wallet.address, 10)}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(wallet.address);
                }}
                className="p-1.5 rounded-lg hover:bg-dark-800 transition-colors text-dark-400 hover:text-dark-200"
                title="复制地址"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                </svg>
              </button>
              <a
                href={getAddressExplorerUrl(wallet.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg hover:bg-dark-800 transition-colors text-dark-400 hover:text-dark-200"
                title="在 Etherscan 查看"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>
          </div>
          <p className="font-mono text-xs text-dark-600 mt-1 break-all">{wallet.address}</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={onSend}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold hover:from-shield-500 hover:to-vault-500 transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            发送 ETH
          </button>
          <button
            onClick={onRefreshBalance}
            className="px-4 py-3 rounded-xl border border-dark-600 text-dark-300 hover:text-dark-100 hover:border-dark-500 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
            </svg>
            刷新
          </button>
        </div>
      </div>

      {/* Get testnet ETH */}
      <div className="p-4 rounded-xl bg-shield-900/20 border border-shield-500/20">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-shield-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-shield-300 font-medium text-sm">获取测试网 ETH</p>
            <p className="text-dark-400 text-xs mt-1">
              余额不足？访问水龙头获取免费的 Sepolia 测试网 ETH：
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <a
                href="https://sepoliafaucet.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-shield-500/10 text-shield-300 text-xs border border-shield-500/20 hover:bg-shield-500/20 transition-colors"
              >
                Sepolia Faucet <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
              </a>
              <a
                href="https://www.alchemy.com/faucets/ethereum-sepolia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-shield-500/10 text-shield-300 text-xs border border-shield-500/20 hover:bg-shield-500/20 transition-colors"
              >
                Alchemy Faucet <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Self-custody education card */}
      <div className="p-4 rounded-xl bg-vault-900/20 border border-vault-500/20">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-vault-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <div>
            <p className="text-vault-300 font-medium text-sm">自托管意味着什么？</p>
            <p className="text-dark-400 text-xs mt-1">
              自托管（Self-Custody）意味着您完全掌控自己的私钥和资产。没有第三方可以冻结、没收或限制您的资金。
              这赋予您真正的金融自主权，但也意味着您需要对自己的安全负全责——丢失助记词就是丢失资产。
              正如 imToken 所倡导的：Your Digital World, Under Your Control。
            </p>
          </div>
        </div>
      </div>

      {/* Security reminders */}
      <div className="p-4 rounded-xl bg-yellow-900/15 border border-yellow-700/20">
        <h3 className="text-yellow-300 font-medium text-sm mb-2 flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          安全提醒
        </h3>
        <ul className="space-y-1.5 text-xs text-dark-400">
          <li>• 本演示使用 sessionStorage 存储密钥，关闭浏览器即清除</li>
          <li>• 真实钱包应使用硬件钱包或专业加密存储方案</li>
          <li>• 永远不要在不可信的环境输入助记词</li>
          <li>• 定期检查授权和交易记录，防范钓鱼攻击</li>
        </ul>
      </div>
    </div>
  );
}
