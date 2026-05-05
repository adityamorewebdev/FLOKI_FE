import auth from '@react-native-firebase/auth';
import { API_ENDPOINTS } from '../utils/constants';
import { getFreshFirebaseIdToken } from './firebase';

export type ReportStatus = 'pending' | 'resolved';

export type ReportImage = {
  publicId: string;
  secureUrl: string;
  resourceType: string;
  format: string;
  bytes: number;
  width: number;
  height: number;
  originalName: string;
  uploadedAt: string | null;
};

export type ReportUploadAsset = {
  uri: string;
  type?: string;
  fileName?: string;
};

export type ReportListItem = {
  id: string;
  sequenceNumber: number;
  email: string;
  description: string;
  images: ReportImage[];
  status: ReportStatus;
  createdAt: string | null;
  resolutionMessage: string;
};

export type ReportDetails = {
  id: string;
  email: string;
  description: string;
  images: ReportImage[];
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

export const submitReport = async (
  description: string,
  images: ReportUploadAsset[] = [],
): Promise<ReportDetails> => {
  const token = await getAuthToken();
  const hasImages = images.length > 0;
  let body: FormData | string;

  if (hasImages) {
    const formData = new FormData();
    formData.append('description', description);
    images.forEach((image, index) => {
      formData.append('images', {
        uri: image.uri,
        type: image.type || 'image/jpeg',
        name: image.fileName || `report-image-${index + 1}.jpg`,
      } as any);
    });
    body = formData;
  } else {
    body = JSON.stringify({ description });
  }

  const response = await fetch(API_ENDPOINTS.REPORTS, {
    method: 'POST',
    headers: hasImages
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
    body: body as any,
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
