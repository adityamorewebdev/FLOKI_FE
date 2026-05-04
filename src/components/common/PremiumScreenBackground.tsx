import React from 'react';
import { ImageBackground, StyleProp, View, ViewStyle } from 'react-native';
import { styles } from './PremiumScreenBackgroundStyles';
import FloatingElementsBackground from './FloatingElementsBackground';

export type PremiumBackgroundVariant = 'home' | 'wallet' | 'reward' | 'account';

type BackdropProps = {
  variant?: PremiumBackgroundVariant;
  showFloatingElements?: boolean;
};

type ScreenProps = BackdropProps & {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const variantStyles = {
  home: styles.home,
  wallet: styles.wallet,
  reward: styles.reward,
  account: styles.account,
};

const variantAccent = {
  home: styles.homeAccent,
  wallet: styles.walletAccent,
  reward: styles.rewardAccent,
  account: styles.accountAccent,
};

const variantBeam = {
  home: styles.homeBeam,
  wallet: styles.walletBeam,
  reward: styles.rewardBeam,
  account: styles.accountBeam,
};

const variantSpark = {
  home: styles.homeSpark,
  wallet: styles.walletSpark,
  reward: styles.rewardSpark,
  account: styles.accountSpark,
};

export const PremiumBackdrop = ({
  variant = 'account',
  showFloatingElements = true,
}: BackdropProps) => (
  <View pointerEvents="none" style={styles.backdrop}>
    {showFloatingElements ? (
      <FloatingElementsBackground />
    ) : (
      <>
        <ImageBackground
          source={require('../../assets/images/global-background.jpg')}
          resizeMode="repeat"
          style={styles.texture}
          imageStyle={styles.textureImage}
        />
        <View style={styles.base} />
        <View style={styles.topWash} />
        <View style={styles.bottomVignette} />
        <View style={[styles.majorGlow, variantStyles[variant]]} />
        <View style={[styles.accentGlow, variantAccent[variant]]} />
        <View style={[styles.beam, variantBeam[variant]]} />
        <View style={[styles.beam, styles.beamTwo]} />
        <View style={[styles.spark, variantSpark[variant]]} />
        <View style={[styles.spark, styles.sparkTwo]} />
        <View style={[styles.spark, styles.sparkThree]} />
        <View style={styles.readabilityScrim} />
      </>
    )}
  </View>
);

const PremiumScreenBackground = ({
  children,
  style,
  variant = 'account',
  showFloatingElements = true,
}: ScreenProps) => {
  return (
    <View style={[styles.root, style]}>
      <PremiumBackdrop variant={variant} showFloatingElements={showFloatingElements} />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default PremiumScreenBackground;
