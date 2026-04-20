/**
 * Mining Service
 * Talks to /api/mining endpoints. Auth uses a fresh Firebase ID token.
 *
 * STATUS LIFECYCLE (RewardStatus):
 *   null → 'mining' → 'claimed' → 'withdrawal'
 *
 * WALLET BALANCE RULE:
 *   Total earnings come from the backend aggregate of Reward docs
 *   with status='claimed'. Withdrawn amounts are excluded.
 */

import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { getFreshFirebaseIdToken } from './firebase';

export type RewardStatus = 'mining' | 'claim' | 'claimed' | 'withdrawal' | null;

export type MiningSession = {
  sessionId: string;
  status: 'active' | 'completed' | 'cancelled';
  rewardStatus: RewardStatus;
  startTime: string;
  endTime: string;
  serverTime: string;
  durationSeconds: number;
  elapsedSeconds: number;
  remainingSeconds: number;
  isComplete: boolean;
  isClaimable: boolean;
  multiplier: number;
  baseDollarValue: number;
  coinPrice: number;
  rateValue: number;
  flokiPerHour: number;
  ratePerSecond: number;
};

export type ClaimResult = {
  sessionId: string;
  reward: number;
  elapsedSeconds: number;
  walletBalance: number;
  rewardStatus: RewardStatus;
  claimedAt: string;
};

export type WithdrawalRecord = {
  withdrawalId: string;
  amount: number;
  status: 'pending' | 'completed' | 'rejected';
  wallet: string;
  withdrawalDate: string | null;
  createdAt: string | null;
};

export type TransactionRecord = {
  _id: string;
  type: 'mining' | 'daily_reward' | 'bonus' | 'referral' | 'withdrawal';
  reward: number;
  createdDate: string;
  meta?: any;
};

const getAuthToken = async (): Promise<string> => {
  const user = auth().currentUser;
  if (!user) {
    throw new Error('You must be signed in to mine.');
  }
  return getFreshFirebaseIdToken(user);
};

const request = async <T>(
  url: string,
  method: 'GET' | 'POST',
  body?: Record<string, unknown>,
): Promise<T> => {
  const token = await getAuthToken();
  const init: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  };
  if (body) {
    init.body = JSON.stringify({ ...body, idToken: token });
  } else if (method === 'POST') {
    init.body = JSON.stringify({ idToken: token });
  }

  const response = await fetch(url, init);

  let data: any = null;
  try {
    data = await response.json();
  } catch {
    // ignore body parse errors — handled below
  }

  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Mining request failed.');
  }

  return data as T;
};

export const fetchMiningStatus = async (): Promise<MiningSession | null> => {
  const data = await request<{ success: boolean; session: MiningSession | null }>(
    API_ENDPOINTS.MINING_STATUS,
    'GET',
  );
  return data.session;
};

export const startMining = async (): Promise<MiningSession> => {
  const data = await request<{ success: boolean; session: MiningSession }>(
    API_ENDPOINTS.MINING_START,
    'POST',
  );
  return data.session;
};

export const claimMining = async (): Promise<ClaimResult> => {
  return request<ClaimResult>(API_ENDPOINTS.MINING_CLAIM, 'POST');
};

/**
 * Submit a withdrawal request for the current claimed reward.
 * Creates a WithdrawHistory record (status=pending) and moves
 * reward status to 'withdrawal'.
 */
export const withdrawMining = async (): Promise<WithdrawalRecord> => {
  return request<WithdrawalRecord>(API_ENDPOINTS.MINING_WITHDRAW, 'POST');
};

/**
 * Fetch all pending withdrawals for the wallet pending tab.
 */
export const fetchPendingWithdrawals = async (): Promise<WithdrawalRecord[]> => {
  const data = await request<{ success: boolean; withdrawals: WithdrawalRecord[] }>(
    API_ENDPOINTS.WALLET_WITHDRAWALS_PENDING,
    'GET',
  );
  return data.withdrawals;
};

/**
 * Aggregated wallet balance — SUM of Reward.totalEarned where status='claimed'.
 * Withdrawn rewards are NOT included.
 */
export const fetchWalletBalance = async (): Promise<number> => {
  const data = await request<{ success: boolean; walletBalance: number }>(
    API_ENDPOINTS.WALLET_BALANCE,
    'GET',
  );
  return data.walletBalance;
};

export type ExploitRecord = {
  id: string;
  type: 'mining' | 'withdrawal';
  heading: string;
  time: string;
  value: number;
  positive: boolean;
};

export type AccountStats = {
  totalWithdrawal: number;
  miningSpeed: string;
  recentExploits: ExploitRecord[];
};

/**
 * Fetch full transaction ledger.
 */
export const fetchTransactionHistory = async (): Promise<TransactionRecord[]> => {
  const data = await request<{ success: boolean; transactions: TransactionRecord[] }>(
    API_ENDPOINTS.MINING_HISTORY,
    'GET',
  );
  return data.transactions;
};

/**
 * Fetch account stats: total withdrawal, mining speed, and recent exploits.
 */
export const fetchAccountStats = async (): Promise<AccountStats> => {
  const data = await request<{ success: boolean; stats: AccountStats }>(
    API_ENDPOINTS.ACCOUNT_STATS,
    'GET',
  );
  return data.stats;
};

/**
 * Pure helper: live coin counter for the UI tick.
 * coins = elapsedSeconds * ratePerSecond, capped at the full session.
 */
export const computeLiveCoins = (
  session: MiningSession,
  nowMs: number,
): number => {
  const startMs = new Date(session.startTime).getTime();
  const elapsedSec = Math.max(
    0,
    Math.min(
      Math.floor((nowMs - startMs) / 1000),
      session.durationSeconds,
    ),
  );
  return elapsedSec * session.ratePerSecond;
};

/**
 * Server-time-aware "now". We assume small clock skew and adjust by the
 * delta the backend reported in `serverTime` vs. our local clock at fetch.
 */
export const buildServerClock = (session: MiningSession) => {
  const serverAtFetchMs = new Date(session.serverTime).getTime();
  const localAtFetchMs = Date.now();
  const skew = serverAtFetchMs - localAtFetchMs;
  return () => Date.now() + skew;
};
