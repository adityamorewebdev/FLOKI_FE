import React from 'react';
import { ImageBackground, ImageBackgroundProps } from 'react-native';
import { styles } from './ScreenBackgroundStyles';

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

export default ScreenBackground;
