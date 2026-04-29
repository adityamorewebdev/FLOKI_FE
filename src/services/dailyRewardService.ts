/**
 * Daily Reward Frontend Service
 */

import { API_ENDPOINTS } from '../utils/constants';
import auth from '@react-native-firebase/auth';
import { getFreshFirebaseIdToken } from './firebase';

export type DailyRewardStatus = {
  day: number;
  status: 'locked' | 'unlocked' | 'claimed';
};

export type DailyRewardData = {
  status: DailyRewardStatus[];
  coinPrice: number;
  multipliers: number[];
  miningStartedToday?: boolean;
  availabilityMessage?: string;
};

const getAuthToken = async (): Promise<string> => {
  const user = auth().currentUser;
  if (!user) throw new Error('Not authenticated');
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
    data = null;
  }

  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Request failed.');
  }

  return data as T;
};

/**
 * Fetches the daily reward data, including status of each day,
 * current coin price, and multipliers.
 */
export const fetchDailyRewardStatus = async (): Promise<DailyRewardData> => {
  const data = await request<{ success: boolean; status: DailyRewardData }>(
    API_ENDPOINTS.DAILY_REWARDS_STATUS,
    'GET'
  );
  // Return the whole status object which now contains multipliers and coinPrice
  return data.status;
};

export const claimDailyReward = async (
  dayNumber: number,
  rewardAd: { adWatched: boolean; adId: string },
): Promise<any> => {
  return request(API_ENDPOINTS.DAILY_REWARDS_CLAIM, 'POST', {
    dayNumber,
    ...rewardAd,
  });
};
