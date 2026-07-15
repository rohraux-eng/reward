export interface BankAccount {
  id: string;
  bankName: string;
  accountType: 'Checking' | 'Savings';
  accountNumber: string;
  balanceUSD: number;
  isSecurePlaidConnected?: boolean;
}

export interface RewardWallet {
  balanceRWD: number;
  exchangeRate: number; // 1 RWD = $X USD (e.g., 0.01)
}

export interface Transaction {
  id: string;
  type: 'earn' | 'deposit' | 'convert' | 'withdraw';
  amountRWD: number;
  amountUSD: number;
  description: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  // If the bot proposes a transaction, include it here for approval in UI
  pendingTransaction?: {
    type: 'deposit' | 'convert';
    amountRWD: number;
    amountUSD: number;
    bankAccountId?: string;
  };
}
