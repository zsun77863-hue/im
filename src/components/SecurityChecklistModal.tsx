'use client';

import React, { useState } from 'react';
import type { SecurityCheckItem } from '@/types';

const SECURITY_CHECKS: Record<string, { title: string; items: SecurityCheckItem[] }> = {
  create_wallet: {
    title: '创建钱包安全检查 / Wallet Creation Security Check',
    items: [
      {
        id: 'offline_env',
        label: '我处于安全的网络环境中',
        description: '确认当前设备没有被恶意软件感染，网络连接安全',
      },
      {
        id: 'no_real_assets',
        label: '我理解这是测试网演示',
        description: '本钱包在 Sepolia 测试网创建，不涉及真实资产',
      },
      {
        id: 'backup_ready',
        label: '我已准备好安全备份助记词',
        description: '助记词是恢复钱包的唯一方式，请准备纸笔进行离线备份',
      },
      {
        id: 'understand_self_custody',
        label: '我理解自托管的含义',
        description: '自托管意味着我完全掌控密钥，丢失助记词即丢失资产访问权',
      },
    ],
  },
  import_wallet: {
    title: '导入钱包安全检查 / Wallet Import Security Check',
    items: [
      {
        id: 'testnet_only',
        label: '我确认导入的是测试网钱包',
        description: '请勿在演示项目中导入包含真实资产的钱包助记词',
      },
      {
        id: 'trust_env',
        label: '我信任当前的运行环境',
        description: '确认浏览器和设备安全，没有被篡改或监控',
      },
      {
        id: 'understand_risk',
        label: '我理解在非官方环境输入助记词的风险',
        description: '在真实场景中，应仅在官方应用中输入助记词',
      },
      {
        id: 'no_phishing',
        label: '我不是被钓鱼引导到本页面',
        description: '确认我是主动访问本演示项目，而非通过可疑链接跳转',
      },
    ],
  },
  send_transaction: {
    title: '转账安全检查 / Transaction Security Check',
    items: [
      {
        id: 'verify_recipient',
        label: '我已仔细核对收款地址',
        description: '区块链交易不可逆，错误地址将导致资产永久丢失',
      },
      {
        id: 'verify_amount',
        label: '我已确认转账金额正确',
        description: '请再次确认金额，包括小数点位置',
      },
      {
        id: 'testnet_confirm',
        label: '我确认这是测试网转账',
        description: '本交易在 Sepolia 测试网执行，不涉及真实资产',
      },
      {
        id: 'no_rush',
        label: '我没有被催促或胁迫进行此交易',
        description: '任何催促您快速转账的行为都可能是诈骗',
      },
    ],
  },
  disconnect_wallet: {
    title: '断开钱包确认 / Disconnect Wallet Confirmation',
    items: [
      {
        id: 'backup_confirmed',
        label: '我已安全备份助记词',
        description: '断开后本地数据将被清除，没有备份将无法恢复',
      },
      {
        id: 'understand_clear',
        label: '我理解本地数据将被清除',
        description: 'sessionStorage 中的密钥信息将被删除',
      },
    ],
  },
};

interface SecurityChecklistModalProps {
  isOpen: boolean;
  action: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function SecurityChecklistModal({ isOpen, action, onConfirm, onCancel }: SecurityChecklistModalProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  if (!isOpen) return null;

  const checkConfig = SECURITY_CHECKS[action];
  if (!checkConfig) return null;

  const allChecked = checkConfig.items.every((item) => checkedItems.has(item.id));

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-dark-900 rounded-2xl border border-dark-700 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-shield-900/50 to-vault-900/50 border-b border-dark-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-shield-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-shield-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-dark-100">{checkConfig.title}</h3>
              <p className="text-dark-400 text-xs mt-0.5">请逐项确认后再继续操作</p>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="p-5 space-y-3 max-h-[60vh] overflow-y-auto">
          {checkConfig.items.map((item) => (
            <label
              key={item.id}
              className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                checkedItems.has(item.id)
                  ? 'bg-shield-500/10 border-shield-500/30'
                  : 'bg-dark-800/50 border-dark-700 hover:border-dark-600'
              }`}
            >
              <input
                type="checkbox"
                checked={checkedItems.has(item.id)}
                onChange={() => toggleItem(item.id)}
                className="mt-0.5 w-4 h-4 rounded border-dark-600 text-shield-500 focus:ring-shield-500 bg-dark-800"
              />
              <div>
                <p className={`text-sm font-medium ${checkedItems.has(item.id) ? 'text-shield-300' : 'text-dark-200'}`}>
                  {item.label}
                </p>
                <p className="text-xs text-dark-500 mt-0.5">{item.description}</p>
              </div>
            </label>
          ))}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-dark-700 flex gap-3">
          <button
            onClick={() => {
              setCheckedItems(new Set());
              onCancel();
            }}
            className="px-5 py-2.5 rounded-xl border border-dark-600 text-dark-400 hover:text-dark-200 hover:border-dark-500 transition-colors"
          >
            取消
          </button>
          <button
            onClick={() => {
              setCheckedItems(new Set());
              onConfirm();
            }}
            disabled={!allChecked}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:from-shield-500 hover:to-vault-500 transition-all"
          >
            确认并继续
          </button>
        </div>
      </div>
    </div>
  );
}
