import { ethers } from 'ethers';

// Sepolia testnet configuration
export const SEPOLIA_RPC = 'https://rpc.sepolia.org';
export const SEPOLIA_CHAIN_ID = 11155111;
export const NETWORK_NAME = 'Sepolia Testnet';
export const EXPLORER_URL = 'https://sepolia.etherscan.io';

// Alternative RPCs for reliability
const FALLBACK_RPCS = [
  'https://ethereum-sepolia-rpc.publicnode.com',
  'https://1rpc.io/sepolia',
  'https://rpc2.sepolia.org',
];

/**
 * Get a provider for Sepolia testnet with fallback
 */
export function getProvider(): ethers.JsonRpcProvider {
  const rpcs = [SEPOLIA_RPC, ...FALLBACK_RPCS];
  const randomRpc = rpcs[Math.floor(Math.random() * rpcs.length)];
  return new ethers.JsonRpcProvider(randomRpc, SEPOLIA_CHAIN_ID, {
    staticNetwork: true,
  });
}

/**
 * Create a new HD wallet with 12-word mnemonic
 * All processing happens locally - no data leaves the browser
 */
export function createWallet(): { address: string; mnemonic: string; privateKey: string } {
  const wallet = ethers.Wallet.createRandom();
  return {
    address: wallet.address,
    mnemonic: wallet.mnemonic!.phrase,
    privateKey: wallet.privateKey,
  };
}

/**
 * Import wallet from mnemonic phrase
 * All processing happens locally - no data leaves the browser
 */
export function importWalletFromMnemonic(mnemonic: string): { address: string; privateKey: string } {
  try {
    const wallet = ethers.Wallet.fromPhrase(mnemonic.trim());
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
    };
  } catch (error: any) {
    throw new Error('助记词无效 / Invalid mnemonic: ' + (error.message || ''));
  }
}

/**
 * Get ETH balance for an address on Sepolia testnet
 */
export async function getBalance(address: string): Promise<string> {
  const provider = getProvider();
  const balance = await provider.getBalance(address);
  return ethers.formatEther(balance);
}

/**
 * Send ETH on Sepolia testnet
 * All signing happens locally - private key never leaves the browser
 */
export async function sendETH(
  privateKey: string,
  toAddress: string,
  amount: string
): Promise<{ hash: string; from: string; to: string; value: string }> {
  const provider = getProvider();
  const wallet = new ethers.Wallet(privateKey, provider);

  // Validate recipient address
  if (!ethers.isAddress(toAddress)) {
    throw new Error('无效的接收地址 / Invalid recipient address');
  }

  // Validate amount
  const parsedAmount = ethers.parseEther(amount);
  if (parsedAmount <= 0n) {
    throw new Error('转账金额必须大于0 / Amount must be greater than 0');
  }

  // Check balance
  const balance = await provider.getBalance(wallet.address);
  const gasEstimate = await provider.estimateGas({
    from: wallet.address,
    to: toAddress,
    value: parsedAmount,
  });
  const feeData = await provider.getFeeData();
  const gasCost = gasEstimate * (feeData.gasPrice || 0n);

  if (balance < parsedAmount + gasCost) {
    throw new Error(
      `余额不足（含Gas费）/ Insufficient balance (including gas). 余额: ${ethers.formatEther(balance)} ETH, 需要: ${ethers.formatEther(parsedAmount + gasCost)} ETH`
    );
  }

  const tx = await wallet.sendTransaction({
    to: toAddress,
    value: parsedAmount,
  });

  return {
    hash: tx.hash,
    from: wallet.address,
    to: toAddress,
    value: amount,
  };
}

/**
 * Validate Ethereum address
 */
export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address);
}

/**
 * Shorten address for display
 */
export function shortenAddress(address: string, chars = 6): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Get explorer link for transaction
 */
export function getTxExplorerUrl(txHash: string): string {
  return `${EXPLORER_URL}/tx/${txHash}`;
}

/**
 * Get explorer link for address
 */
export function getAddressExplorerUrl(address: string): string {
  return `${EXPLORER_URL}/address/${address}`;
}
