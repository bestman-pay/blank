export const CHAIN_ENV = (process.env.EXPO_PUBLIC_CHAIN_ENV || 'testnet') as
  | 'testnet'
  | 'mainnet';

export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const ALCHEMY_RPC_TESTNET = process.env.EXPO_PUBLIC_ALCHEMY_RPC_TESTNET || '';
export const ALCHEMY_RPC_MAINNET = process.env.EXPO_PUBLIC_ALCHEMY_RPC_MAINNET || '';

export const USDC_TESTNET = process.env.EXPO_PUBLIC_USDC_TESTNET || '';
export const USDC_MAINNET = process.env.EXPO_PUBLIC_USDC_MAINNET || '';

export const CHAIN_ID = CHAIN_ENV === 'mainnet' ? 8453 : 84532;

export const ALCHEMY_RPC_URL =
  CHAIN_ENV === 'mainnet' ? ALCHEMY_RPC_MAINNET : ALCHEMY_RPC_TESTNET;

export const USDC_ADDRESS =
  CHAIN_ENV === 'mainnet' ? USDC_MAINNET : USDC_TESTNET;

export const USDC_DECIMALS = 6;
