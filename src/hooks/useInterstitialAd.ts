import { useEffect, useRef, useState } from 'react';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import { ADMOB_INTERSTITIAL_ID } from '../utils/constants';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : ADMOB_INTERSTITIAL_ID;

let interstitial = InterstitialAd.createForAdRequest(adUnitId, {
  requestNonPersonalizedAdsOnly: true,
});

let isLoaded = false;
let isLoading = false;
const loadListeners = new Set<(loaded: boolean) => void>();

const notifyListeners = () => {
  loadListeners.forEach(listener => listener(isLoaded));
};

const attachLifecycleListeners = () => {
  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    isLoaded = true;
    isLoading = false;
    notifyListeners();
  });

  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    isLoaded = false;
    notifyListeners();
    ensureLoaded();
  });

  interstitial.addAdEventListener(AdEventType.ERROR, () => {
    isLoaded = false;
    isLoading = false;
    notifyListeners();
  });
};

const ensureLoaded = () => {
  if (isLoaded || isLoading) return;
  isLoading = true;
  try {
    interstitial.load();
  } catch {
    isLoading = false;
  }
};

attachLifecycleListeners();
ensureLoaded();

export const showInterstitialAd = () => {
  if (isLoaded) {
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
    ensureLoaded();
    return () => {
      loadListeners.delete(listener);
    };
  }, []);

  return { showAd: showAdRef.current, loaded };
};
