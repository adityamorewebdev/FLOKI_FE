import React from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';

const TopBanner = () => {
  return (
    <View style={styles.bannerWrap}>
      <View style={styles.bannerHalo} />

      <Image
        source={require('../../assets/images/rewards-banner.png')}
        style={styles.bannerImage}
        resizeMode="contain"
      />

      <View style={styles.bannerRivetTL} />
      <View style={styles.bannerRivetTR} />
      <View style={styles.bannerRivetBL} />
      <View style={styles.bannerRivetBR} />
    </View>
  );
};

export default TopBanner;
