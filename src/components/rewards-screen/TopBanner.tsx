import React from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';

const TopBanner = () => {
  return (
    <View style={styles.bannerWrap}>
      <Image
        source={require('../../assets/images/rewards-banner.png')}
        style={styles.bannerImage}
        resizeMode="contain"
      />
    </View>
  );
};

export default TopBanner;
