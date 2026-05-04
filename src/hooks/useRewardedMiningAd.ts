import { useCallback, useRef, useState } from 'react';
import {
  AdEventType,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';
import { FALLBACK_INTERSTITIAL_ID } from '../utils/constants';
import { getCachedAppSettings } from '../services/appSettingsService';

const getAdUnitId = () => {
  if (__DEV__) return TestIds.REWARDED;
  const settings = getCachedAppSettings();
  return settings?.admobSettings?.rewardedId || settings?.admobSettings?.interstitialId || FALLBACK_INTERSTITIAL_ID;
};

export type RewardedMiningAdResult = {
  adId: string;
};

export const useRewardedMiningAd = () => {
  const [showing, setShowing] = useState(false);
  const activeRequestRef = useRef<Promise<RewardedMiningAdResult> | null>(null);

  const showRewardedAd = useCallback(() => {
    if (activeRequestRef.current) {
      return activeRequestRef.current;
    }

    const request = new Promise<RewardedMiningAdResult>((resolve, reject) => {
      setShowing(true);

      let rewardEarned = false;
      const adId = getAdUnitId();
      const watchedAdId = `${adId}:${Date.now()}:${Math.random().toString(36).slice(2, 10)}`;
      const rewarded = RewardedAd.createForAdRequest(adId, {
        requestNonPersonalizedAdsOnly: true,
      });

      const subscriptions: Array<() => void> = [];
      const cleanup = () => {
        subscriptions.forEach((unsubscribe) => unsubscribe());
        activeRequestRef.current = null;
        setShowing(false);
      };

      subscriptions.push(
        rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
          rewardEarned = true;
        }),
      );

      subscriptions.push(
        rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
          rewarded.show().catch(() => {
            cleanup();
            reject(new Error('Could not show the mining ad.'));
          });
        }),
      );

      subscriptions.push(
        rewarded.addAdEventListener(AdEventType.CLOSED, () => {
          cleanup();
          if (rewardEarned) {
            resolve({ adId: watchedAdId });
            return;
          }
          reject(new Error('Please watch the full ad to start mining.'));
        }),
      );

      subscriptions.push(
        rewarded.addAdEventListener(AdEventType.ERROR, () => {
          cleanup();
          reject(new Error('Could not load the mining ad.'));
        }),
      );

      rewarded.load();
    });

    activeRequestRef.current = request;
    return request;
  }, []);

  return {
    showRewardedAd,
    showing,
  };
};
