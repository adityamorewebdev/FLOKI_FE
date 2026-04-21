import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, Text, View, Image, Animated } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';

type Props = {
  visible: boolean;
  onClose: () => void;
  onUpgrade?: (multiplier: number) => void;
  actionLabel?: string;
};

const MULTIPLIERS = [
  { label: 'x1', value: 1, style: styles.bubbleTop },
  { label: 'x2', value: 2, style: styles.bubbleUpperLeft },
  { label: 'x4', value: 4, style: styles.bubbleUpperRight },
  { label: 'x8', value: 8, style: styles.bubbleLeft },
  { label: 'x10', value: 10, style: styles.bubbleRight },
  { label: 'x15', value: 15, style: styles.bubbleLowerLeft },
  { label: 'x20', value: 20, style: styles.bubbleLowerRight },
  { label: 'x25', value: 25, style: styles.bubbleBottomRight },
];

const UpgradeMultiplierModal: React.FC<Props> = ({
  visible,
  onClose,
  onUpgrade,
  actionLabel = 'UPGRADE',
}) => {
  const orbitalScaleRef = useRef(new Animated.Value(1)).current;
  const orbitalOpacityRef = useRef(new Animated.Value(1)).current;
  const [selectedMultiplier, setSelectedMultiplier] = useState(1);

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

            {MULTIPLIERS.map(({ label, value, style }) => (
              <Pressable
                key={label}
                onPress={() => setSelectedMultiplier(value)}
                style={[
                  styles.multiplierBubble,
                  style,
                  selectedMultiplier === value && styles.multiplierBubbleSelected,
                ]}
              >
                <Text style={styles.multiplierBubbleText}>{label}</Text>
              </Pressable>
            ))}

            <View style={styles.gemCore}>
              <Image
                source={require('../../assets/images/start-coin.png')}
                style={styles.gemImage}
                resizeMode="contain"
              />
            </View>
          </View>

          <Pressable onPress={() => (onUpgrade ? onUpgrade(selectedMultiplier) : onClose())}>
            <Shimmer style={styles.upgradeBtn} duration={1800}>
              <Text style={styles.upgradeBtnText}>{actionLabel}</Text>
            </Shimmer>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default UpgradeMultiplierModal;
