import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Shimmer from '../common/Shimmer';
import { colors, palette, premiumButtons, premiumColors } from '../../theme';

type RewardClaimedModalProps = {
  visible: boolean;
  amount: string;
  onClose: () => void;
  day?: number;
  ribbonLabel?: string;
  headerLabel?: string;
  tagline?: string;
  ctaLabel?: string;
};

const RewardClaimedModal: React.FC<RewardClaimedModalProps> = ({
  visible,
  amount,
  onClose,
  day,
  ribbonLabel = 'REWARD CLAIMED',
  headerLabel,
  tagline = 'Come back tomorrow for more!',
  ctaLabel = 'AWESOME',
}) => {
  const resolvedHeader = headerLabel ?? (typeof day === 'number' ? `DAY ${day}` : 'BONUS');
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      scale.setValue(0.6);
      opacity.setValue(0);
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          friction: 6,
          tension: 80,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();

      const pulseLoop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1,
            duration: 1100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0,
            duration: 1100,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      );
      pulseLoop.start();

      return () => {
        pulseLoop.stop();
      };
    }
  }, [visible, scale, opacity, pulse]);

  const haloScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.12],
  });
  const haloOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.75],
  });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          style={[styles.cardOuter, { opacity, transform: [{ scale }] }]}
        >
          <Pressable onPress={() => {}}>
            <View style={styles.cardInner}>
              <View style={styles.cornerTL} />
              <View style={styles.cornerTR} />
              <View style={styles.cornerBL} />
              <View style={styles.cornerBR} />

              <View style={styles.ribbon}>
                <Text style={styles.ribbonText}>{ribbonLabel}</Text>
              </View>

              <View style={styles.iconWrap}>
                <Animated.View
                  style={[
                    styles.halo,
                    { opacity: haloOpacity, transform: [{ scale: haloScale }] },
                  ]}
                />
                <View style={styles.iconRing}>
                  <View style={styles.iconCore}>
                    <MaterialCommunityIcons
                      name="gift"
                      size={56}
                      color={premiumColors.goldLight}
                    />
                  </View>
                </View>
                <View style={[styles.sparkle, styles.sparkleTL]}>
                  <MaterialCommunityIcons
                    name="star-four-points"
                    size={14}
                    color={palette.sun}
                  />
                </View>
                <View style={[styles.sparkle, styles.sparkleTR]}>
                  <MaterialCommunityIcons
                    name="star-four-points"
                    size={10}
                    color={palette.goldLight}
                  />
                </View>
                <View style={[styles.sparkle, styles.sparkleBL]}>
                  <MaterialCommunityIcons
                    name="star-four-points"
                    size={10}
                    color={palette.goldLight}
                  />
                </View>
                <View style={[styles.sparkle, styles.sparkleBR]}>
                  <MaterialCommunityIcons
                    name="star-four-points"
                    size={14}
                    color={palette.sun}
                  />
                </View>
              </View>

              <Text style={styles.dayLabel}>{resolvedHeader}</Text>

              <View style={styles.divider} />

              <Text style={styles.subtitle}>You received</Text>
              <View style={styles.amountRow}>
                <Text style={styles.amountValue}>{amount}</Text>
                <Text style={styles.amountUnit}>FLOKI</Text>
              </View>

              <Text style={styles.tagline}>{tagline}</Text>

              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Dismiss claimed reward"
                style={styles.ctaPressable}
              >
                {({ pressed }) => (
                  <Shimmer style={styles.ctaShadowWrap}>
                    <View style={[styles.cta, pressed && styles.ctaPressed]}>
                      <MaterialCommunityIcons
                        name="check-decagram"
                        size={20}
                        color={palette.white}
                      />
                      <Text style={styles.ctaLabel}>{ctaLabel}</Text>
                    </View>
                  </Shimmer>
                )}
              </Pressable>
            </View>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

const CORNER = 10;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay.modalScrim,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  cardOuter: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: premiumColors.goldLight,
    backgroundColor: premiumColors.panel,
    padding: 5,
    shadowColor: premiumColors.gold,
    shadowOpacity: 0.55,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 18,
  },
  cardInner: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    backgroundColor: palette.deepNavy,
    paddingTop: 34,
    paddingBottom: 22,
    paddingHorizontal: 22,
    alignItems: 'center',
    overflow: 'hidden',
  },
  cornerTL: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: CORNER,
    height: CORNER,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: premiumColors.goldLight,
  },
  cornerTR: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: CORNER,
    height: CORNER,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: premiumColors.goldLight,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    width: CORNER,
    height: CORNER,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: premiumColors.goldLight,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: CORNER,
    height: CORNER,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: premiumColors.goldLight,
  },
  ribbon: {
    position: 'absolute',
    top: -1,
    alignSelf: 'center',
    backgroundColor: premiumColors.goldMuted,
    paddingHorizontal: 18,
    paddingVertical: 5,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderWidth: 1,
    borderColor: premiumColors.goldLight,
    borderTopWidth: 0,
  },
  ribbonText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    color: palette.burnInk,
  },
  iconWrap: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
    marginBottom: 8,
  },
  halo: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: premiumColors.glowStrong,
  },
  iconRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: premiumColors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(11, 24, 51, 0.6)',
  },
  iconCore: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 1,
    borderColor: premiumColors.hairlineStrong,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
  },
  sparkle: {
    position: 'absolute',
  },
  sparkleTL: { top: 6, left: 8 },
  sparkleTR: { top: 12, right: 4 },
  sparkleBL: { bottom: 10, left: 4 },
  sparkleBR: { bottom: 4, right: 10 },
  dayLabel: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
    color: premiumColors.goldLight,
    marginTop: 6,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: premiumColors.hairlineStrong,
    marginVertical: 12,
  },
  subtitle: {
    fontSize: 12,
    letterSpacing: 1.5,
    color: premiumColors.textSoft,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  amountValue: {
    fontSize: 22,
    fontWeight: '900',
    color: palette.sun,
    textShadowColor: palette.burnInk,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  amountUnit: {
    fontSize: 13,
    fontWeight: '800',
    color: premiumColors.goldLight,
    letterSpacing: 2,
    marginLeft: 6,
  },
  tagline: {
    fontSize: 12,
    color: premiumColors.textMuted,
    marginTop: 10,
    marginBottom: 18,
    textAlign: 'center',
  },
  ctaPressable: {
    width: '100%',
  },
  ctaShadowWrap: {
    borderRadius: 14,
    width: '100%',
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 14,
    backgroundColor: premiumButtons.primary.backgroundColor,
    borderWidth: 1,
    borderColor: premiumButtons.primary.borderColor,
    overflow: 'hidden',
    shadowColor: premiumButtons.primary.shadowColor,
    shadowOpacity: premiumButtons.primary.shadowOpacity,
    shadowRadius: premiumButtons.primary.shadowRadius,
    shadowOffset: premiumButtons.primary.shadowOffset,
    elevation: premiumButtons.primary.elevation,
  },
  ctaPressed: {
    opacity: 0.92,
    transform: [{ translateY: 2 }],
  },
  ctaLabel: {
    color: palette.white,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginLeft: 10,
  },
});

export default RewardClaimedModal;
