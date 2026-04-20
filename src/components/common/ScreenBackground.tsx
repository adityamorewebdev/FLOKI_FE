import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import PremiumScreenBackground, {
  PremiumBackgroundVariant,
} from './PremiumScreenBackground';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: PremiumBackgroundVariant;
};

const ScreenBackground = ({ children, style, variant = 'account' }: Props) => {
  return (
    <PremiumScreenBackground style={style} variant={variant}>
      {children}
    </PremiumScreenBackground>
  );
};

export default ScreenBackground;
