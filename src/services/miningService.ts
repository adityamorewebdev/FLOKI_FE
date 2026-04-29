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
  currentMultiplier: number;
  baseDollarValue: number;
  coinPrice: number;
  rateValue: number;
  flokiPerHour: number;
  ratePerSecond: number;
  multiplierHistory?: MultiplierHistoryEntry[];
};

export type MultiplierHistoryEntry = {
  multiplier: number;
  startTime: string;
  endTime?: string | null;
  earnedPoints?: number;
  expectedPoints?: number;
  duration?: number;
  adWatched?: boolean;
  adId?: string;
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

export type StartMiningInput = {
  durationSeconds: number;
  multiplier: number;
  adWatched: boolean;
  adId: string;
  unlockHistory: Array<{
    multiplier: number;
    adId: string;
  }>;
};

export const startMining = async (input?: StartMiningInput): Promise<MiningSession> => {
  const data = await request<{ success: boolean; session: MiningSession }>(
    API_ENDPOINTS.MINING_START,
    'POST',
    input,
  );
  return data.session;
};

export type UpdateMiningMultiplierInput = {
  multiplier: number;
  adWatched: boolean;
  adId: string;
};

export const updateMiningMultiplier = async (
  input: UpdateMiningMultiplierInput,
): Promise<MiningSession> => {
  const data = await request<{ success: boolean; session: MiningSession }>(
    API_ENDPOINTS.MINING_MULTIPLIER,
    'POST',
    input,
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
 * Fetch all completed (paid) withdrawals for the wallet paid tab.
 */
export const fetchPaidWithdrawals = async (): Promise<WithdrawalRecord[]> => {
  const data = await request<{ success: boolean; withdrawals: WithdrawalRecord[] }>(
    API_ENDPOINTS.WALLET_WITHDRAWALS_PAID,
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

export type AccountStats = {
  totalWithdrawal: number;
  miningSpeed: string;
  earnings?: {
    mining: number;
    dailyReward: number;
    giftReward: number;
    referralReward: number;
    lifetimeEarnings: number;
  };
};

export type LeaderboardEntry = {
  rank: number;
  userId: string | null;
  name: string;
  email: string;
  imageUrl: string;
  totalEarned: number;
};

export type TransactionPage = {
  transactions: TransactionRecord[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/**
 * Fetch full transaction ledger (legacy, non-paginated).
 */
export const fetchTransactionHistory = async (): Promise<TransactionRecord[]> => {
  const data = await request<{ success: boolean; transactions: TransactionRecord[] }>(
    `${API_ENDPOINTS.MINING_HISTORY}?page=1&limit=1000`,
    'GET',
  );
  return data.transactions;
};

/**
 * Fetch a single page of transactions (10 per page by default).
 */
export const fetchTransactionPage = async (
  page = 1,
  limit = 10,
): Promise<TransactionPage> => {
  const data = await request<{
    success: boolean;
    transactions: TransactionRecord[];
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }>(
    `${API_ENDPOINTS.MINING_HISTORY}?page=${page}&limit=${limit}`,
    'GET',
  );
  return {
    transactions: data.transactions,
    page: data.page,
    limit: data.limit,
    total: data.total,
    totalPages: data.totalPages,
  };
};

/**
 * Fetch top lifetime earners for the leaderboard.
 */
export const fetchLeaderboard = async (limit = 10): Promise<LeaderboardEntry[]> => {
  const data = await request<{ success: boolean; leaderboard: LeaderboardEntry[] }>(
    `${API_ENDPOINTS.MINING_LEADERBOARD}?limit=${limit}`,
    'GET',
  );
  return data.leaderboard;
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
  if (Array.isArray(session.multiplierHistory) && session.multiplierHistory.length > 0) {
    return session.multiplierHistory.reduce((total, entry) => {
      const segmentStart = new Date(entry.startTime).getTime();
      const rawSegmentEnd = entry.endTime
        ? new Date(entry.endTime).getTime()
        : nowMs;
      const segmentEnd = Math.min(rawSegmentEnd, nowMs, startMs + session.durationSeconds * 1000);
      const elapsedSec = Math.max(0, Math.floor((segmentEnd - segmentStart) / 1000));
      const rateValue = session.baseDollarValue / session.coinPrice;
      const ratePerSecond = (rateValue * entry.multiplier) / 3600;
      return total + elapsedSec * ratePerSecond;
    }, 0);
  }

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
