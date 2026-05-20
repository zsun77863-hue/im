# 盾链 ShieldVault — 自托管钱包演示

> **Your Digital World, Under Your Control**
> imToken 10周年 AI共创活动作品

## 作品简介 / Project Introduction

**中文简介**：
盾链（ShieldVault）是一款面向 Web3 新手的自托管钱包演示应用，旨在以"Your Digital World, Under Your Control"为核心理念，让用户在浏览器中安全体验创建钱包、查看余额、测试网转账等全流程。所有密钥均在本地生成与存储，绝不触碰服务器。项目深度融合 imToken 安全哲学，每次关键操作前弹出安全检查清单，多维度风险提示贯穿始终。盾链不是产品，而是一堂可交互的自托管安全课。

**English Introduction**：
ShieldVault is a self-custody wallet demo designed for Web3 newcomers, built around the core philosophy "Your Digital World, Under Your Control." Users can safely experience the full workflow of creating a wallet, checking balances, and making testnet transfers — all within the browser. All keys are generated and stored locally; no data ever touches a server. The project deeply integrates imToken's security philosophy: a security checklist pops up before every critical operation, and multi-dimensional risk warnings are woven throughout the experience. ShieldVault is not a product — it's an interactive self-custody security lesson.

## 核心功能 / Core Features

1. **本地创建钱包** — 12词助记词在浏览器本地生成，绝不触碰服务器
2. **导入已有钱包** — 支持通过助记词恢复钱包（含安全确认）
3. **查看地址与余额** — 显示 ETH 地址和 Sepolia 测试网余额
4. **测试网转账** — 向任意地址发送 Sepolia ETH
5. **安全检查清单** — 每次关键操作前弹出安全确认弹窗
6. **安全风险提示** — 多处醒目警告横幅贯穿全流程
7. **自托管教育** — 安全学堂模块，涵盖私钥管理、自托管理念、常见威胁等
8. **深色科技风主题** — 护盾、法阵等视觉元素，营造安全信任感

## 技术架构 / Tech Stack

| 层级 | 技术 |
|------|------|
| 框架 | Next.js 15 + React 19 + TypeScript |
| 区块链交互 | ethers.js v6 |
| 密钥管理 | ethers.js HDNode（本地助记词生成与派生） |
| 样式 | Tailwind CSS 3.4 + 自定义深色主题 |
| 网络 | Sepolia Testnet (Chain ID: 11155111) |
| 部署 | Vercel |

## 项目结构 / Project Structure

```
src/
├── app/
│   ├── globals.css          # 全局样式（深色主题、动画）
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 主页面（状态管理、路由）
├── components/
│   ├── Header.tsx           # 顶部导航栏
│   ├── WelcomeScreen.tsx    # 欢迎页
│   ├── WalletCreate.tsx     # 创建钱包（助记词展示与备份确认）
│   ├── WalletImport.tsx     # 导入钱包
│   ├── WalletDashboard.tsx  # 钱包仪表盘（余额、地址、操作）
│   ├── SendTransaction.tsx  # 发送交易
│   ├── SecurityChecklistModal.tsx  # 安全检查清单弹窗
│   ├── SecurityEducation.tsx       # 安全学堂
│   └── Toast.tsx            # 通知组件
├── lib/
│   └── wallet.ts            # 钱包核心逻辑（创建、导入、余额、转账）
└── types/
    └── index.ts             # TypeScript 类型定义
```

## 本地运行 / Local Development

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 打开浏览器访问
# http://localhost:3000
```

## Vercel 部署 / Deploy to Vercel

### 方法一：通过 Vercel CLI

```bash
# 1. 安装 Vercel CLI
npm i -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署
vercel

# 4. 部署到生产环境
vercel --prod
```

### 方法二：通过 GitHub 集成

1. 将代码推送到 GitHub 仓库
2. 访问 [vercel.com](https://vercel.com) 并登录
3. 点击 "New Project" → Import Git Repository
4. 选择你的 GitHub 仓库
5. Framework Preset 选择 "Next.js"
6. 点击 "Deploy"
7. 等待部署完成，获取访问链接

## 安全声明 / Security Disclaimer

⚠️ **本项目为 imToken 10周年 AI共创活动演示作品，仅用于自托管安全教育目的。**

- 所有操作均在 **Sepolia 测试网** 执行
- **请勿输入任何真实资产或真实助记词**
- 密钥存储在浏览器 **sessionStorage** 中，关闭页面即清除
- 绝不硬编码任何真实助记词或私钥
- 每次关键操作前均有醒目的安全风险警告弹窗
- 明确标注"自托管演示项目，请勿输入真实资产"

## Token Core 参考说明 / Token Core Reference

### 参考了哪些 Token Core 相关材料

1. **Token Core Monorepo** (github.com/consenlabs/token-core-monorepo)
   - 参考了其本地密钥管理的安全架构设计理念
   - 参考了 HD 钱包派生路径（BIP-32/39/44）的实现方式
   - 参考了多链统一架构的模块化设计思想
   - 参考了交易签名在本地完成、私钥不接触网络的安全原则

2. **Token UI** (github.com/consenlabs/token-ui)
   - 参考了 security 目录下的安全组件设计
   - 参考了交易风险检测和授权管理的 UI 模式
   - 参考了安全提示和风险警告的交互设计
   - 参考了安全检查清单的交互模式

3. **安全理念融合**
   - 本项目将 Token Core 的"本地密钥、永不触网"理念应用到浏览器环境
   - 将 Token UI Security 的安全检查模式转化为安全检查清单弹窗
   - 在安全学堂中详细介绍了 Token Core 的安全架构

### Token Core 使用说明

Token Core 是 imToken 的核心引擎，采用 Rust 语言编写，提供了跨平台的区块链钱包核心功能：

**核心模块**：
- `token-core`：核心钱包功能，包括密钥管理、交易签名
- `token-ethers`：以太坊相关功能
- `token-bitcoin`：比特币相关功能

**安全特性**：
- 所有密钥操作在设备本地完成
- 使用操作系统级安全存储（iOS Keychain / Android Keystore）
- 支持 BIP-32 HD 钱包派生
- 交易签名不接触网络

**在本项目中的应用**：
由于 Token Core 是 Rust 库，无法直接在浏览器中使用。本项目使用 ethers.js 实现了与 Token Core 相同的安全理念：
- 本地助记词生成（BIP-39）
- HD 钱包派生（BIP-32/44）
- 本地交易签名
- 密钥不触网原则

## 创作笔记 / Creative Notes

### 设计理念
盾链的名称取自"盾"（Shield，安全防护）和"链"（Chain，区块链），寓意为区块链世界提供安全护盾。视觉上采用深色科技风配合护盾、法阵等元素，营造安全信任感。

### 安全设计
安全是本项目的核心主题，体现在每一个交互细节中：
1. **安全检查清单**：创建钱包、导入钱包、转账、断开钱包四个关键操作前均弹出安全检查
2. **风险提示横幅**：每个页面都有醒目的测试网和安全警告
3. **安全教育**：安全学堂模块涵盖私钥管理、自托管理念、常见威胁、Token Core 架构
4. **数据安全**：使用 sessionStorage 存储，关闭即清除；绝不硬编码密钥

### 技术选择
- 选择 ethers.js 而非 web3.js，因为其更轻量、类型支持更好
- 选择 Next.js 而非纯 HTML，因为其 SSR 能力和开发体验更好
- 选择 Sepolia 测试网，因为其稳定性和广泛支持

### imToken 安全哲学的体现
- "Your Digital World, Under Your Control" 贯穿整个应用
- 参考了 Token Core 的本地密钥管理理念
- 参考了 Token UI Security 的安全组件设计
- 将安全检查作为强制流程而非可选提示

## 演示视频脚本 / Demo Video Script (60-90秒)

**[0-10秒] 开场**
- 画面：深色背景，盾链 Logo 和护盾动画出现
- 旁白："盾链 ShieldVault — Your Digital World, Under Your Control。imToken 10周年 AI共创作品。"

**[10-25秒] 创建钱包**
- 画面：点击"创建钱包"→ 安全检查清单弹出 → 逐项确认 → 12词助记词展示
- 旁白："创建钱包前，安全检查清单确保您了解每一步。助记词在浏览器本地生成，绝不触碰服务器。"

**[25-40秒] 查看余额**
- 画面：钱包仪表盘，显示地址和 Sepolia 测试网余额
- 旁白："查看您的钱包地址和测试网余额。所有操作在 Sepolia 测试网执行，零真实资产风险。"

**[40-60秒] 测试网转账**
- 画面：点击"发送 ETH"→ 输入地址和金额 → 安全检查清单 → 确认发送
- 旁白："转账前再次弹出安全检查。确认收款地址和金额，区块链交易不可逆，安全第一。"

**[60-75秒] 安全学堂**
- 画面：点击"安全学堂"→ 展示安全知识卡片
- 旁白："安全学堂涵盖私钥管理、自托管理念、常见威胁和 Token Core 安全架构。盾链不是产品，而是一堂可交互的自托管安全课。"

**[75-90秒] 结尾**
- 画面：回到首页，展示 imToken 10周年标识
- 旁白："盾链 ShieldVault — 让每个人都能安全地掌控自己的数字世界。"

## License

MIT
