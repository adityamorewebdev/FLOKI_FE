import React from 'react';
import { ImageBackground, StyleSheet, ImageBackgroundProps } from 'react-native';

type Props = {
  children: React.ReactNode;
  style?: ImageBackgroundProps['style'];
};

const ScreenBackground = ({ children, style }: Props) => {
  return (
    <ImageBackground
      source={require('../../assets/images/global-background.jpg')}
      resizeMode="repeat"
      style={[styles.background, style]}
    >
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});

export default ScreenBackground;
