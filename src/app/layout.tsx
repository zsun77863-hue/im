import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '盾链 ShieldVault — 自托管钱包演示',
  description: 'Your Digital World, Under Your Control — imToken 10周年 AI共创活动作品，安全自托管钱包交互演示',
  keywords: ['self-custody', 'wallet', 'imToken', 'security', 'testnet', 'Web3'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-dark-950 text-dark-50 antialiased">
        {children}
      </body>
    </html>
  );
}
