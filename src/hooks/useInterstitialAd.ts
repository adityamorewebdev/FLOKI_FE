import { useEffect, useRef, useState } from 'react';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import { FALLBACK_INTERSTITIAL_ID } from '../utils/constants';
import { getCachedAppSettings } from '../services/appSettingsService';

let interstitial: InterstitialAd | null = null;
let isLoaded = false;
let isLoading = false;
const loadListeners = new Set<(loaded: boolean) => void>();

const getAdUnitId = () => {
  if (__DEV__) return TestIds.INTERSTITIAL;
  const settings = getCachedAppSettings();
  return settings?.admobSettings?.interstitialId || FALLBACK_INTERSTITIAL_ID;
};

const notifyListeners = () => {
  loadListeners.forEach(listener => listener(isLoaded));
};

const attachLifecycleListeners = (instance: InterstitialAd) => {
  instance.addAdEventListener(AdEventType.LOADED, () => {
    isLoaded = true;
    isLoading = false;
    notifyListeners();
  });

  instance.addAdEventListener(AdEventType.CLOSED, () => {
    isLoaded = false;
    notifyListeners();
    ensureLoaded();
  });

  instance.addAdEventListener(AdEventType.ERROR, () => {
    isLoaded = false;
    isLoading = false;
    notifyListeners();
  });
};

const ensureLoaded = () => {
  if (isLoaded || isLoading) return;

  if (!interstitial) {
    interstitial = InterstitialAd.createForAdRequest(getAdUnitId(), {
      requestNonPersonalizedAdsOnly: true,
    });
    attachLifecycleListeners(interstitial);
  }

  isLoading = true;
  try {
    interstitial.load();
  } catch {
    isLoading = false;
  }
};

export const showInterstitialAd = () => {
  if (isLoaded && interstitial) {
    try {
      interstitial.show();
    } catch {
      isLoaded = false;
      notifyListeners();
      ensureLoaded();
    }
    return;
  }
  ensureLoaded();
};

export const useInterstitialAd = () => {
  const [loaded, setLoaded] = useState(isLoaded);
  const showAdRef = useRef(showInterstitialAd);

  useEffect(() => {
    const listener = (next: boolean) => setLoaded(next);
    loadListeners.add(listener);
    
    // Defer loading until settings might be available
    const settings = getCachedAppSettings();
    if (settings) {
      ensureLoaded();
    }
    
    return () => {
      loadListeners.delete(listener);
    };
  }, []);

  return { showAd: showAdRef.current, loaded };
};
