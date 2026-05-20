'use client';

import React from 'react';
import type { WalletState } from '@/types';

interface HeaderProps {
  wallet: WalletState | null;
  onDisconnect: () => void;
  onShowEducation: () => void;
}

export default function Header({ wallet, onDisconnect, onShowEducation }: HeaderProps) {
  return (
    <header className="border-b border-dark-800 bg-dark-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-shield-500 to-vault-600 flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">盾链 ShieldVault</h1>
            <p className="text-[10px] text-dark-500 -mt-0.5">Your Digital World, Under Your Control</p>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onShowEducation}
            className="px-3 py-1.5 text-xs rounded-lg border border-dark-700 text-dark-400 hover:text-dark-200 hover:border-dark-600 transition-colors"
          >
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              安全学堂
            </span>
          </button>

          {wallet && (
            <button
              onClick={onDisconnect}
              className="px-3 py-1.5 text-xs rounded-lg border border-red-800/50 text-red-400 hover:bg-red-900/30 transition-colors"
            >
              断开钱包
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
