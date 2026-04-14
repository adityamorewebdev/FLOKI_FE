import React from 'react';
import { View, Image } from 'react-native';
import { styles } from './styles';

const CenterHero = () => {
  return (
    <View style={styles.heroWrap}>
      <Image
        source={require('../../assets/images/background-trophies.png')}
        style={styles.heroImage}
        resizeMode="contain"
      />
    </View>
  );
};

export default CenterHero;
