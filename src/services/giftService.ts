/**
 * Gift Reward Frontend Service
 */

import { API_ENDPOINTS } from '../utils/constants';
import auth from '@react-native-firebase/auth';
import { getFreshFirebaseIdToken } from './firebase';

export type GiftClaimResponse = {
  success: boolean;
  message: string;
  amount: number;
  coinPrice: number;
  percent: number;
  rewardId: string;
  claimedAt: string;
};

const getAuthToken = async (): Promise<string> => {
  const user = auth().currentUser;
  if (!user) throw new Error('Not authenticated');
  return getFreshFirebaseIdToken(user);
};

export const claimGiftReward = async (): Promise<GiftClaimResponse> => {
  const token = await getAuthToken();
  const response = await fetch(API_ENDPOINTS.GIFT_CLAIM, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ idToken: token }),
  });
  const data = await response.json();

  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Could not claim gift.');
  }

  return data as GiftClaimResponse;
};
