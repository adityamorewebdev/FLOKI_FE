import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { getFreshFirebaseIdToken } from './firebase';

export type ReferredUser = {
  id: string;
  name: string;
  email: string;
  imageUrl: string;
  joinedAt: string | null;
};

export type ReferralTransaction = {
  id: string;
  referredUser: {
    id: string;
    name: string;
    email: string;
    imageUrl: string;
  };
  amountEarned: number;
  source: 'mining' | 'earning';
  createdAt: string;
};

export type ReferralSummary = {
  referralCode: string;
  referralLink: string;
  totalReferredUsers: number;
  activeReferredUsers: ReferredUser[];
  totalReferralEarnings: number;
  recentTransactions: ReferralTransaction[];
};

const getAuthToken = async (): Promise<string> => {
  const user = auth().currentUser;
  if (!user) {
    throw new Error('You must be signed in to view referrals.');
  }
  return getFreshFirebaseIdToken(user);
};

export const fetchReferralSummary = async (): Promise<ReferralSummary> => {
  const token = await getAuthToken();
  const response = await fetch(API_ENDPOINTS.REFERRAL_SUMMARY, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Could not load referrals.');
  }

  return data.summary;
};
