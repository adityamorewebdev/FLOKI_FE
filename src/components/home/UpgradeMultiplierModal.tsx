import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, Text, View, Image, Animated } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';

type Props = {
  visible: boolean;
  onClose: () => void;
  currentMultiplier: number;
  onUpgrade?: (multiplier: number) => void | Promise<void>;
  actionLabel?: string;
  busy?: boolean;
  mode?: 'active' | 'start';
  highestUnlockedMultiplier?: number;
  selectedMultiplier?: number;
  onSelectMultiplier?: (multiplier: number) => void;
  onUnlockNext?: (multiplier: number) => void | Promise<void>;
};

const MULTIPLIERS = [
  { label: 'x1', value: 1, style: styles.bubbleTop },
  { label: 'x2', value: 2, style: styles.bubbleUpperRight },
  { label: 'x4', value: 4, style: styles.bubbleRight },
  { label: 'x8', value: 8, style: styles.bubbleLowerRight },
  { label: 'x10', value: 10, style: styles.bubbleBottom },
  { label: 'x15', value: 15, style: styles.bubbleLowerLeft },
  { label: 'x20', value: 20, style: styles.bubbleLeft },
  { label: 'x25', value: 25, style: styles.bubbleUpperLeft },
];

const UpgradeMultiplierModal: React.FC<Props> = ({
  visible,
  onClose,
  currentMultiplier,
  onUpgrade,
  actionLabel = 'UPGRADE',
  busy = false,
  mode = 'active',
  highestUnlockedMultiplier,
  onSelectMultiplier,
}) => {
  const orbitalScaleRef = useRef(new Animated.Value(1)).current;
  const orbitalOpacityRef = useRef(new Animated.Value(1)).current;
  const currentIndex = Math.max(0, MULTIPLIERS.findIndex((item) => item.value === currentMultiplier));
  const unlockedIndex = highestUnlockedMultiplier
    ? MULTIPLIERS.findIndex((item) => item.value === highestUnlockedMultiplier)
    : (mode === 'start' ? -1 : currentIndex);
  const nextMultiplier = MULTIPLIERS[unlockedIndex + 1] || null;
  const defaultSelectedMultiplier = mode === 'start'
    ? currentMultiplier
    : (nextMultiplier?.value ?? currentMultiplier);
  const [selectedMultiplier, setSelectedMultiplier] = useState(defaultSelectedMultiplier);

  useEffect(() => {
    setSelectedMultiplier(defaultSelectedMultiplier);
  }, [currentMultiplier, defaultSelectedMultiplier, visible]);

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
            {mode === 'start'
              ? 'Mining starts at x1. Tap next to continue to speed selection.'
              : 'Unlock one next multiplier at a time by watching an ad.'}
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

            {MULTIPLIERS.map(({ label, value, style }, index) => {
              const isCurrent = mode === 'active' && value === currentMultiplier;
              const isUnlocked = mode === 'start' ? value === currentMultiplier : index <= unlockedIndex;
              const isNext = value === nextMultiplier?.value;
              const isSelected = selectedMultiplier === value;
              const isLocked = !isUnlocked && !isNext;

              return (
                <Pressable
                  key={label}
                  disabled={busy || (!isUnlocked && !isNext)}
                  onPress={() => {
                    if (isUnlocked) {
                      setSelectedMultiplier(value);
                      onSelectMultiplier?.(value);
                      return;
                    }
                    if (isNext) {
                      setSelectedMultiplier(value);
                    }
                  }}
                  style={[
                    styles.multiplierBubble,
                    style,
                    isCurrent && styles.multiplierBubbleCurrent,
                    isSelected && styles.multiplierBubbleSelected,
                    isLocked && styles.multiplierBubbleLocked,
                  ]}
                >
                  <Text style={styles.multiplierBubbleText}>{label}</Text>
                  <Text style={styles.multiplierBubbleMeta}>
                    {mode === 'start'
                      ? (value === currentMultiplier ? 'START' : 'LOCK')
                      : (isCurrent ? 'LIVE' : isUnlocked ? 'READY' : isNext ? 'NEXT' : 'LOCK')}
                  </Text>
                </Pressable>
              );
            })}

            <View style={styles.gemCore}>
              <Image
                source={require('../../assets/images/start-coin.png')}
                style={styles.gemImage}
                resizeMode="contain"
              />
            </View>
          </View>

          {nextMultiplier && mode !== 'start' ? (
            <Pressable
              disabled={busy}
              onPress={() => {
                onUpgrade?.(nextMultiplier.value);
              }}
            >
              <Shimmer style={styles.upgradeBtn} duration={1800}>
                <Text style={styles.upgradeBtnText}>
                  {`${actionLabel} ${nextMultiplier.value}X`}
                </Text>
              </Shimmer>
            </Pressable>
          ) : null}

          {mode === 'start' ? (
            <Pressable
              disabled={busy}
              onPress={() => {
                if (!onUpgrade) {
                  onClose();
                  return;
                }
                onUpgrade(currentMultiplier);
              }}
            >
              <Shimmer style={styles.upgradeBtn} duration={1800}>
                <Text style={styles.upgradeBtnText}>
                  {actionLabel}
                </Text>
              </Shimmer>
            </Pressable>
          ) : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default UpgradeMultiplierModal;
