export interface WalletState {
  address: string;
  mnemonic: string;
  privateKey: string;
  balance: string;
  network: string;
}

export interface TransactionResult {
  hash: string;
  from: string;
  to: string;
  value: string;
  network: string;
}

export interface SecurityCheckItem {
  id: string;
  label: string;
  description: string;
}

export type AppStep = 'welcome' | 'create' | 'import' | 'dashboard' | 'send';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
}
