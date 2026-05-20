'use client';

import React, { useState } from 'react';

interface WalletImportProps {
  onImport: (mnemonic: string) => void;
  onBack: () => void;
}

export default function WalletImport({ onImport, onBack }: WalletImportProps) {
  const [mnemonic, setMnemonic] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [understood, setUnderstood] = useState(false);

  const wordCount = mnemonic.trim().split(/\s+/).filter(Boolean).length;
  const isValidMnemonic = wordCount === 12 || wordCount === 24;

  return (
    <div className="max-w-2xl mx-auto py-8">
      {/* Warning */}
      <div className="mb-6 p-4 rounded-xl bg-red-900/30 border border-red-500/40">
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 text-red-400 flex-shrink-0 security-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-red-300 font-semibold">安全警告 / Security Warning</p>
            <p className="text-red-400/80 text-sm mt-1">
              本项目为测试网演示，请勿输入真实资产的助记词！
              输入助记词意味着您信任本页面的运行环境。在真实场景中，请仅在官方应用中输入助记词。
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold gradient-text mb-2">导入钱包</h2>
        <p className="text-dark-400">通过助记词恢复已有钱包</p>
      </div>

      {/* Mnemonic input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-dark-300 mb-2">
          助记词 / Mnemonic Phrase
        </label>
        <textarea
          value={mnemonic}
          onChange={(e) => setMnemonic(e.target.value)}
          placeholder="请输入12或24个英文单词，用空格分隔&#10;Enter 12 or 24 words separated by spaces"
          className="w-full h-32 p-4 rounded-xl bg-dark-900 border border-dark-700 text-dark-100 placeholder-dark-600 focus:border-shield-500 focus:ring-1 focus:ring-shield-500 transition-colors resize-none font-mono text-sm"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className={`text-xs ${isValidMnemonic ? 'text-green-400' : wordCount > 0 ? 'text-yellow-400' : 'text-dark-500'}`}>
            {wordCount > 0 ? `已输入 ${wordCount} 个单词` : '请输入助记词'}
            {isValidMnemonic && ' ✓ 格式正确'}
          </span>
        </div>
      </div>

      {/* Confirmation */}
      <div className="space-y-3 mb-6">
        <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
          />
          <span className="text-sm text-dark-300">
            我确认这是测试网钱包的助记词，不包含真实资产 / I confirm this is a testnet wallet without real assets
          </span>
        </label>

        <label className="flex items-start gap-3 p-3 rounded-lg bg-dark-900/50 border border-dark-800 cursor-pointer">
          <input
            type="checkbox"
            checked={understood}
            onChange={(e) => setUnderstood(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
          />
          <span className="text-sm text-dark-300">
            我理解在非官方环境输入助记词的风险 / I understand the risks of entering mnemonics in non-official environments
          </span>
        </label>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-xl border border-dark-700 text-dark-400 hover:text-dark-200 hover:border-dark-600 transition-colors"
        >
          返回
        </button>
        <button
          onClick={() => onImport(mnemonic)}
          disabled={!isValidMnemonic || !confirmed || !understood}
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:from-shield-500 hover:to-vault-500 transition-all"
        >
          导入钱包
        </button>
      </div>
    </div>
  );
}
