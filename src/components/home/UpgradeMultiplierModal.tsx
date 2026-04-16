import React, { useEffect, useRef } from 'react';
import { Modal, Pressable, Text, View, Image, Animated } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';

type Props = {
  visible: boolean;
  onClose: () => void;
  onUpgrade?: () => void;
};

const MULTIPLIERS = [
  { label: 'x2', style: styles.bubbleTop },
  { label: 'x15', style: styles.bubbleLeft },
  { label: 'x4', style: styles.bubbleRight },
  { label: 'x10', style: styles.bubbleBottomLeft },
  { label: 'x25', style: styles.bubbleBottomRight },
];

const UpgradeMultiplierModal: React.FC<Props> = ({ visible, onClose, onUpgrade }) => {
  const orbitalScaleRef = useRef(new Animated.Value(1)).current;
  const orbitalOpacityRef = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (visible) {
      // Start wave animation
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(orbitalScaleRef, {
              toValue: 0.82,
              duration: 1200,
              useNativeDriver: false,
            }),
            Animated.timing(orbitalOpacityRef, {
              toValue: 0.4,
              duration: 1200,
              useNativeDriver: false,
            }),
          ]),
          Animated.parallel([
            Animated.timing(orbitalScaleRef, {
              toValue: 1.08,
              duration: 1200,
              useNativeDriver: false,
            }),
            Animated.timing(orbitalOpacityRef, {
              toValue: 0.1,
              duration: 1200,
              useNativeDriver: false,
            }),
          ]),
          Animated.parallel([
            Animated.timing(orbitalScaleRef, {
              toValue: 1,
              duration: 600,
              useNativeDriver: false,
            }),
            Animated.timing(orbitalOpacityRef, {
              toValue: 1,
              duration: 600,
              useNativeDriver: false,
            }),
          ]),
        ])
      ).start();
    }
  }, [visible, orbitalScaleRef, orbitalOpacityRef]);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderSpacer} />
            <Text style={styles.modalTitle}>Upgrade Multiplier</Text>
            <Pressable style={styles.modalCloseBtn} onPress={onClose} hitSlop={8}>
              <Text style={styles.modalCloseTxt}>×</Text>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Boost mining speed and earnings instantly.
          </Text>

          <View style={styles.orbitalWrap}>
            <Animated.View
              style={[
                styles.orbitalGlow,
                {
                  transform: [{ scale: orbitalScaleRef }],
                  opacity: orbitalOpacityRef,
                },
              ]}
            />
            <Animated.View
              style={[
                styles.orbitalRingCircle,
                {
                  transform: [{ scale: orbitalScaleRef }],
                },
              ]}
            />

            {MULTIPLIERS.map(({ label, style }) => (
              <View key={label} style={[styles.multiplierBubble, style]}>
                <Text style={styles.multiplierBubbleText}>{label}</Text>
              </View>
            ))}

            <View style={styles.gemCore}>
              <Image
                source={require('../../assets/images/start-coin.png')}
                style={styles.gemImage}
                resizeMode="contain"
              />
            </View>
          </View>

          <Pressable onPress={onUpgrade ?? onClose}>
            <Shimmer style={styles.upgradeBtn} duration={1800}>
              <Text style={styles.upgradeBtnText}>UPGRADE</Text>
            </Shimmer>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default UpgradeMultiplierModal;
