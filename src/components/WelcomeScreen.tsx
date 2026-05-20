'use client';

import React from 'react';

interface WelcomeScreenProps {
  onCreateWallet: () => void;
  onImportWallet: () => void;
}

export default function WelcomeScreen({ onCreateWallet, onImportWallet }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center py-12">
      {/* Hero shield icon */}
      <div className="relative mb-8">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-shield-500/20 to-vault-500/20 flex items-center justify-center animate-glow">
          <svg className="w-16 h-16 text-shield-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>
        {/* Rotating ring */}
        <div className="absolute inset-0 w-32 h-32 rounded-full border border-shield-500/20 animate-shield-rotate" />
      </div>

      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-3">
        <span className="gradient-text">Your Digital World</span>
        <br />
        <span className="text-dark-200">Under Your Control</span>
      </h2>

      <p className="text-dark-400 text-center max-w-md mb-2 text-lg">
        盾链 — 安全自托管钱包演示
      </p>
      <p className="text-dark-500 text-center max-w-lg mb-10 text-sm">
        在浏览器中安全体验创建钱包、查看余额、测试网转账等全流程。
        所有密钥均在本地生成与存储，绝不触碰服务器。
      </p>

      {/* imToken 10th Anniversary badge */}
      <div className="mb-10 px-4 py-2 rounded-full bg-gradient-to-r from-shield-900/40 to-vault-900/40 border border-shield-500/20">
        <span className="text-shield-300 text-sm font-medium">
          imToken 10周年 AI共创活动作品
        </span>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <button
          onClick={onCreateWallet}
          className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-shield-600 to-vault-600 text-white font-semibold text-lg shadow-lg hover:from-shield-500 hover:to-vault-500 transition-all card-hover"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            创建钱包
          </span>
        </button>

        <button
          onClick={onImportWallet}
          className="flex-1 py-4 px-6 rounded-xl border-2 border-shield-500/40 text-shield-300 font-semibold text-lg hover:bg-shield-900/30 transition-all card-hover"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            导入钱包
          </span>
        </button>
      </div>

      {/* Security features */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        <div className="p-4 rounded-xl bg-dark-900/50 border border-dark-800 text-center card-hover">
          <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-shield-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-shield-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-dark-200 mb-1">本地密钥</h3>
          <p className="text-xs text-dark-500">密钥仅在浏览器本地生成与存储，绝不上传服务器</p>
        </div>

        <div className="p-4 rounded-xl bg-dark-900/50 border border-dark-800 text-center card-hover">
          <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-vault-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-vault-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-dark-200 mb-1">安全检查</h3>
          <p className="text-xs text-dark-500">每次关键操作前弹出安全确认清单</p>
        </div>

        <div className="p-4 rounded-xl bg-dark-900/50 border border-dark-800 text-center card-hover">
          <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-green-500/10 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-dark-200 mb-1">测试网安全</h3>
          <p className="text-xs text-dark-500">所有操作在 Sepolia 测试网执行，零真实资产风险</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-12 p-4 rounded-xl bg-yellow-900/20 border border-yellow-700/30 max-w-lg">
        <div className="flex items-start gap-2">
          <svg className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="text-yellow-300 text-sm font-medium">安全声明 / Security Disclaimer</p>
            <p className="text-yellow-400/70 text-xs mt-1">
              本项目为 imToken 10周年 AI共创活动演示作品，仅用于自托管安全教育目的。
              所有操作均在 Sepolia 测试网执行，请勿输入任何真实资产或真实助记词。
              密钥存储在浏览器 sessionStorage 中，关闭页面即清除。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
