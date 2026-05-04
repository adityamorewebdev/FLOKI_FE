import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import PremiumScreenBackground, {
  PremiumBackgroundVariant,
} from './PremiumScreenBackground';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: PremiumBackgroundVariant;
  showFloatingElements?: boolean;
};

const ScreenBackground = ({
  children,
  style,
  variant = 'account',
  showFloatingElements = true,
}: Props) => {
  return (
    <PremiumScreenBackground
      style={style}
      variant={variant}
      showFloatingElements={showFloatingElements}
    >
      {children}
    </PremiumScreenBackground>
  );
};

export default ScreenBackground;
