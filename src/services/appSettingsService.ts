import { AppSettings, AuthResponse } from '../types/authTypes';
import { API_ENDPOINTS } from '../utils/constants';

let cachedAppSettings: AppSettings | null = null;
let inflightRequest: Promise<AppSettings> | null = null;

export const getCachedAppSettings = (): AppSettings | null => cachedAppSettings;

export const primeAppSettingsCache = (settings?: AppSettings | null) => {
  if (!settings) return;
  cachedAppSettings = settings;
};

export const clearAppSettingsCache = () => {
  cachedAppSettings = null;
  inflightRequest = null;
};

export const fetchAppSettings = async (
  options: { force?: boolean } = {},
): Promise<AppSettings> => {
  if (!options.force && cachedAppSettings) {
    return cachedAppSettings;
  }

  if (!options.force && inflightRequest) {
    return inflightRequest;
  }

  inflightRequest = (async () => {
    const response = await fetch(API_ENDPOINTS.APP_SETTINGS, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data: AuthResponse = await response.json();

    if (!response.ok || !data.success || !data.appSettings) {
      throw new Error(data.message || 'Failed to load app settings.');
    }

    cachedAppSettings = data.appSettings;
    return data.appSettings;
  })();

  try {
    return await inflightRequest;
  } finally {
    inflightRequest = null;
  }
};
