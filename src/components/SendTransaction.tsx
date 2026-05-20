'use client';

import React, { useState } from 'react';
import type { WalletState } from '@/types';
import { isValidAddress, NETWORK_NAME } from '@/lib/wallet';

interface SendTransactionProps {
  wallet: WalletState;
  onSend: (toAddress: string, amount: string) => void;
  onBack: () => void;
}

export default function SendTransaction({ wallet, onSend, onBack }: SendTransactionProps) {
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [confirmedTestnet, setConfirmedTestnet] = useState(false);
  const [confirmedAddress, setConfirmedAddress] = useState(false);

  const isAddressValid = isValidAddress(toAddress);
  const balance = parseFloat(wallet.balance);
  const parsedAmount = parseFloat(amount);
  const isAmountValid = !isNaN(parsedAmount) && parsedAmount > 0 && parsedAmount < balance;

  const canSend = isAddressValid && isAmountValid && confirmedTestnet && confirmedAddress;

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6">
      {/* Warning */}
      <div className="p-4 rounded-xl bg-red-900/30 border border-red-500/40">
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 text-red-400 flex-shrink-0 security-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-red-300 font-semibold">转账安全提示 / Transfer Security Warning</p>
            <p className="text-red-400/80 text-sm mt-1">
              本操作在 {NETWORK_NAME} 上执行。区块链交易不可逆，请仔细核对收款地址和金额。
              请勿向测试网地址发送真实资产。
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-bold gradient-text mb-2">发送 ETH</h2>
        <p className="text-dark-400">在 Sepolia 测试网发送以太坊</p>
      </div>

      {/* From address */}
      <div className="p-4 rounded-xl bg-dark-900/50 border border-dark-800">
        <p className="text-dark-500 text-xs mb-1">发送方 / From</p>
        <p className="font-mono text-sm text-dark-200 break-all">{wallet.address}</p>
        <p className="text-dark-600 text-xs mt-1">余额: {balance.toFixed(6)} ETH (测试网)</p>
      </div>

      {/* To address */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-2">
          接收地址 / Recipient Address
        </label>
        <input
          type="text"
          value={toAddress}
          onChange={(e) => setToAddress(e.target.value)}
          placeholder="0x..."
          className="w-full p-3 rounded-xl bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-600 focus:border-shield-500 focus:ring-1 focus:ring-shield-500 transition-colors font-mono text-sm"
        />
        {toAddress && !isAddressValid && (
          <p className="text-red-400 text-xs mt-1">无效的以太坊地址 / Invalid Ethereum address</p>
        )}
        {toAddress && isAddressValid && (
          <p className="text-green-400 text-xs mt-1">地址格式正确 / Valid address format</p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-2">
          金额 / Amount (ETH)
        </label>
        <div className="relative">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.001"
            step="0.0001"
            min="0"
            className="w-full p-3 rounded-xl bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-600 focus:border-shield-500 focus:ring-1 focus:ring-shield-500 transition-colors font-mono text-sm pr-16"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 text-sm">ETH</span>
        </div>
        {amount && !isAmountValid && (
          <p className="text-red-400 text-xs mt-1">
            {parsedAmount <= 0 ? '金额必须大于0' : `余额不足（需预留Gas费），当前余额: ${balance.toFixed(6)} ETH`}
          </p>
        )}
        {/* Quick amount buttons */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => setAmount('0.001')}
            className="px-3 py-1 rounded-lg bg-dark-800 text-dark-400 text-xs border border-dark-700 hover:border-dark-600 transition-colors"
          >
            0.001
          </button>
          <button
            onClick={() => setAmount('0.01')}
            className="px-3 py-1 rounded-lg bg-dark-800 text-dark-400 text-xs border border-dark-700 hover:border-dark-600 transition-colors"
          >
            0.01
          </button>
          <button
            onClick={() => setAmount('0.1')}
            className="px-3 py-1 rounded-lg bg-dark-800 text-dark-400 text-xs border border-dark-700 hover:border-dark-600 transition-colors"
          >
            0.1
          </button>
        </div>
      </div>

      {/* Confirmations */}
      <div className="space-y-3">
        <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmedTestnet}
            onChange={(e) => setConfirmedTestnet(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
          />
          <span className="text-sm text-dark-300">
            我确认这是测试网转账，不涉及真实资产 / I confirm this is a testnet transfer with no real value
          </span>
        </label>

        <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmedAddress}
            onChange={(e) => setConfirmedAddress(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
          />
          <span className="text-sm text-dark-300">
            我已仔细核对收款地址和金额 / I have verified the recipient address and amount
          </span>
        </label>
      </div>

      {/* Transaction summary */}
      {canSend && (
        <div className="p-4 rounded-xl bg-shield-900/20 border border-shield-500/20">
          <h3 className="text-shield-300 font-medium text-sm mb-3">交易摘要 / Transaction Summary</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-dark-400">网络</span>
              <span className="text-dark-200">{NETWORK_NAME}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-400">发送金额</span>
              <span className="text-dark-200">{amount} ETH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-400">接收地址</span>
              <span className="text-dark-200 font-mono">{toAddress.slice(0, 10)}...{toAddress.slice(-8)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-400">Gas费</span>
              <span className="text-dark-400">预估由网络决定</span>
            </div>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl border border-dark-700 text-dark-400 hover:text-dark-200 hover:border-dark-600 transition-colors"
        >
          返回
        </button>
        <button
          onClick={() => onSend(toAddress, amount)}
          disabled={!canSend}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:from-shield-500 hover:to-vault-500 transition-all flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
          </svg>
          确认发送
        </button>
      </div>
    </div>
  );
}
