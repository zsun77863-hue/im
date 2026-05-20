'use client';

import React from 'react';

interface SecurityEducationProps {
  onClose: () => void;
}

const EDUCATION_SECTIONS = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
      </svg>
    ),
    title: '私钥与助记词 / Private Keys & Mnemonics',
    color: 'shield',
    content: `私钥是控制区块链资产的唯一凭证，拥有私钥就意味着拥有资产的完全控制权。助记词（通常为12或24个英文单词）是私钥的人类可读形式，由 BIP-39 标准定义。任何获得您助记词的人都可以完全控制您的资产，因此助记词的安全存储至关重要。

最佳实践：
• 使用纸笔抄写助记词，存放在防水防火的安全位置
• 考虑使用金属助记词板（如 Cryptosteel）进行更持久的备份
• 绝不将助记词存储在数字设备上（不截图、不拍照、不保存到云盘）
• 绝不通过网络传输助记词（不通过邮件、聊天工具或任何网站输入）
• 可以将助记词分多份存放在不同安全地点，但每份都必须足够安全`,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: '自托管 vs 托管 / Self-Custody vs Custodial',
    color: 'vault',
    content: `托管式钱包（如交易所钱包）由第三方替您保管私钥，使用方便但存在对手方风险：交易所可能被黑客攻击、破产跑路或冻结您的资产。2022年 FTX 事件就是最好的警示——数十亿用户资产因交易所倒闭而无法追回。

自托管钱包（如 imToken）让您完全掌控私钥，没有第三方可以冻结或没收您的资产。这正是区块链的核心理念："Be your own bank"。但自托管也意味着您需要对自己的安全负全责——丢失助记词就是丢失资产，没有任何客服可以帮您找回。

选择建议：
• 大额资产使用自托管钱包（最好是硬件钱包）
• 日常小额可以使用方便的钱包应用
• 绝不将所有资产存放在单一交易所`,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285zM12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
    title: '常见安全威胁 / Common Security Threats',
    color: 'red',
    content: `Web3 世界存在多种安全威胁，了解它们是保护资产的第一步：

1. 钓鱼攻击（Phishing）：伪造网站或应用诱导您输入助记词或私钥。防范方法：只使用官方渠道下载的应用，仔细核对网址。

2. 恶意授权（Malicious Approval）：通过诱导您签署恶意交易，授权攻击者转移您的代币。防范方法：使用 Token UI Security 等工具检查授权，定期撤销不必要的授权。

3. 社交工程（Social Engineering）：通过冒充客服、项目方或朋友，诱导您转账或泄露密钥。防范方法：任何主动联系您要求转账或提供助记词的都是骗子。

4. 恶意软件（Malware）：键盘记录器、剪贴板劫持等可能窃取您的密钥或替换收款地址。防范方法：使用硬件钱包存储大额资产，保持设备安全。

5. 假空投/假币（Scam Airdrops）：发送无价值代币诱导您前往钓鱼网站。防范方法：不要随意交互未知代币。`,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    title: 'Token Core 安全架构 / Token Core Security Architecture',
    color: 'green',
    content: `Token Core 是 imToken 的核心引擎，采用 Rust 语言编写，提供了企业级的安全保障。其安全架构设计值得所有钱包开发者学习：

1. 本地密钥管理：所有密钥操作均在设备本地完成，私钥永不离开安全沙箱。Token Core 使用操作系统级别的安全存储（如 iOS Keychain、Android Keystore）来保护密钥。

2. 多链统一架构：Token Core 采用模块化设计，支持以太坊、Bitcoin、Cosmos 等多条链，每条链的密钥派生遵循各自的 BIP 标准（BIP-32/44/49等），确保密钥隔离。

3. 交易签名安全：交易签名在本地完成，使用 BIP-32 HD 钱包派生路径，支持多重签名和硬件钱包集成。签名过程不接触网络，杜绝中间人攻击。

4. Token UI Security 组件：Token UI 提供了安全相关的 React 组件，包括交易风险检测、授权管理、钓鱼网站识别等功能，帮助开发者构建安全的钱包界面。

本项目参考了 Token Core 的安全理念，在浏览器环境中实现了本地密钥生成、安全检查清单等核心安全特性。`,
  },
];

export default function SecurityEducation({ onClose }: SecurityEducationProps) {
  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-dark-900 rounded-2xl border border-dark-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-shield-900/50 to-vault-900/50 border-b border-dark-700 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-shield-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-shield-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-dark-100">安全学堂 / Security Academy</h3>
              <p className="text-dark-400 text-xs mt-0.5">自托管安全知识，守护您的数字资产</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-dark-800 transition-colors text-dark-400 hover:text-dark-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-6 overflow-y-auto flex-1">
          {EDUCATION_SECTIONS.map((section, index) => (
            <div key={index} className="p-5 rounded-xl bg-dark-800/50 border border-dark-700">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  section.color === 'shield' ? 'bg-shield-500/15 text-shield-400' :
                  section.color === 'vault' ? 'bg-vault-500/15 text-vault-400' :
                  section.color === 'red' ? 'bg-red-500/15 text-red-400' :
                  'bg-green-500/15 text-green-400'
                }`}>
                  {section.icon}
                </div>
                <h4 className="text-sm font-bold text-dark-200">{section.title}</h4>
              </div>
              <div className="text-xs text-dark-400 leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-dark-700 flex-shrink-0">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold hover:from-shield-500 hover:to-vault-500 transition-all"
          >
            我已了解，返回钱包
          </button>
        </div>
      </div>
    </div>
  );
}
