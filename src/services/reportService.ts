import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { getFreshFirebaseIdToken } from './firebase';

export type ReportStatus = 'pending' | 'resolved';

export type ReportListItem = {
  id: string;
  sequenceNumber: number;
  email: string;
  description: string;
  status: ReportStatus;
  createdAt: string | null;
  resolutionMessage: string;
};

export type ReportDetails = {
  id: string;
  email: string;
  description: string;
  status: ReportStatus;
  createdAt: string | null;
  updatedAt: string | null;
  resolvedAt: string | null;
  resolutionMessage: string;
};

const getAuthToken = async (): Promise<string> => {
  const user = auth().currentUser;
  if (!user) {
    throw new Error('You must be signed in to manage reports.');
  }
  return getFreshFirebaseIdToken(user);
};

export const submitReport = async (description: string): Promise<ReportDetails> => {
  const token = await getAuthToken();
  const response = await fetch(API_ENDPOINTS.REPORTS, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ description }),
  });

  const data = await response.json();
  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Could not submit report.');
  }

  return data.report;
};

export const fetchMyReports = async (): Promise<ReportListItem[]> => {
  const token = await getAuthToken();
  const response = await fetch(API_ENDPOINTS.REPORTS, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Could not load reports.');
  }

  return data.reports;
};

export const fetchReportDetails = async (reportId: string): Promise<ReportDetails> => {
  const token = await getAuthToken();
  const response = await fetch(`${API_ENDPOINTS.REPORTS}/${reportId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();
  if (!response.ok || data?.success === false) {
    throw new Error(data?.message || 'Could not load report details.');
  }

  return data.report;
};
