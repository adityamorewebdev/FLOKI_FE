import React from 'react';
import { View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { styles } from './HomeStyles';

/**
 * DecorativeFrame now serves as the background layer 
 * with the stone texture and ambient glow as per the new design.
 */
const DecorativeFrame: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill}>
      <FastImage
        source={{ uri: 'https://uploads.onecompiler.io/44kbe7ghq/44kbe74nd/global-background.png' }}
        style={styles.stoneBg}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.ambientGlow} />
    </View>
  );
};

import { StyleSheet } from 'react-native';

export default DecorativeFrame;
