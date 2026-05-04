import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { FALLBACK_BANNER_ID } from '../../utils/constants';
import { getCachedAppSettings } from '../../services/appSettingsService';

const AdMobBanner: React.FC = () => {
  const settings = getCachedAppSettings();
  const adUnitId = __DEV__ 
    ? TestIds.BANNER 
    : (settings?.admobSettings?.bannerId || FALLBACK_BANNER_ID);

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
    width: '100%',
    overflow: 'hidden',
  },
});

export default AdMobBanner;
