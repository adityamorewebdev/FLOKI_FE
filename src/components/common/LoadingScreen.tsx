import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, View, ViewStyle } from 'react-native';
import LottieView from 'lottie-react-native';
import { colors, palette } from '../../theme';

const LOADING_ANIMATION = require('../../assets/animations/loading-screen.lottie');

type LoadingScreenProps = {
  visible?: boolean;
  message?: string;
  overlay?: boolean;
  delayMs?: number;
  style?: ViewStyle;
};

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  visible = true,
  message = 'Loading...',
  overlay = false,
  delayMs = 250,
  style,
}) => {
  const [shouldRender, setShouldRender] = useState(visible && delayMs === 0);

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

  if (!shouldRender) {
    return null;
  }

  const content = (
    <View
      pointerEvents="auto"
      style={[overlay ? styles.overlay : styles.screen, style]}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
      accessibilityLiveRegion="polite"
    >
      <View style={styles.content}>
        <LottieView
          source={LOADING_ANIMATION}
          autoPlay
          loop
          resizeMode="contain"
          style={styles.animation}
        />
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
  animation: {
    width: 260,
    height: 260,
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
