import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image, Modal, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, palette, premiumColors } from '../../theme';

const FLOKI_LOGO = require('../../assets/images/floki-logo.png');

type LoadingScreenProps = {
  visible?: boolean;
  message?: string;
  overlay?: boolean;
  delayMs?: number;
  style?: ViewStyle;
};

const WAVE_COUNT = 3;
const WAVE_DURATION = 2400;

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  visible = true,
  message = 'Loading...',
  overlay = false,
  delayMs = 250,
  style,
}) => {
  const [shouldRender, setShouldRender] = useState(visible && delayMs === 0);

  const waveRefs = useRef(
    Array.from({ length: WAVE_COUNT }, () => new Animated.Value(0)),
  ).current;
  const logoPulseRef = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) {
      setShouldRender(false);
      return;
    }

    if (delayMs === 0) {
      setShouldRender(true);
      return;
    }

    const timeout = setTimeout(() => {
      setShouldRender(true);
    }, delayMs);

    return () => clearTimeout(timeout);
  }, [delayMs, visible]);

  useEffect(() => {
    if (!shouldRender) return;

    const waveAnimations = waveRefs.map((val, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay((WAVE_DURATION / WAVE_COUNT) * index),
          Animated.timing(val, {
            toValue: 1,
            duration: WAVE_DURATION,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      ),
    );

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(logoPulseRef, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoPulseRef, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    waveAnimations.forEach(a => a.start());
    pulseAnimation.start();

    return () => {
      waveAnimations.forEach(a => a.stop());
      pulseAnimation.stop();
      waveRefs.forEach(v => v.setValue(0));
      logoPulseRef.setValue(0);
    };
  }, [shouldRender, waveRefs, logoPulseRef]);

  if (!shouldRender) {
    return null;
  }

  const logoScale = logoPulseRef.interpolate({
    inputRange: [0, 1],
    outputRange: [0.96, 1.04],
  });

  const content = (
    <View
      pointerEvents="auto"
      style={[overlay ? styles.overlay : styles.screen, style]}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      accessibilityLiveRegion="polite"
    >
      <View style={styles.content}>
        <View style={styles.waveWrap}>
          {waveRefs.map((val, i) => {
            const scale = val.interpolate({
              inputRange: [0, 1],
              outputRange: [0.55, 1.4],
            });
            const opacity = val.interpolate({
              inputRange: [0, 0.15, 1],
              outputRange: [0, 0.55, 0],
            });
            return (
              <Animated.View
                key={i}
                style={[styles.wave, { transform: [{ scale }], opacity }]}
              />
            );
          })}
          <View style={styles.logoHalo} />
          <Animated.Image
            source={FLOKI_LOGO}
            style={[styles.logo, { transform: [{ scale: logoScale }] }]}
            resizeMode="contain"
          />
        </View>
        <View style={styles.messageChip}>
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    </View>
  );

  if (overlay) {
    return (
      <Modal
        transparent
        visible={shouldRender}
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.modalRoot}>{content}</View>
      </Modal>
    );
  }

  return content;
};

const WAVE_SIZE = 240;
const LOGO_SIZE = 150;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.overlay.modalScrim,
  },
  modalRoot: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(6, 10, 18, 0.94)',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 24,
  },
  waveWrap: {
    width: WAVE_SIZE + 40,
    height: WAVE_SIZE + 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wave: {
    position: 'absolute',
    width: WAVE_SIZE,
    height: WAVE_SIZE,
    borderRadius: WAVE_SIZE / 2,
    borderWidth: 2,
    borderColor: premiumColors.goldLight,
    backgroundColor: premiumColors.glow,
  },
  logoHalo: {
    position: 'absolute',
    width: LOGO_SIZE + 28,
    height: LOGO_SIZE + 28,
    borderRadius: (LOGO_SIZE + 28) / 2,
    backgroundColor: premiumColors.glowSoft,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
  },
  messageChip: {
    marginTop: 6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(10, 21, 40, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(244, 202, 106, 0.18)',
  },
  message: {
    color: palette.goldLight,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default LoadingScreen;
