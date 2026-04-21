import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  View,
  Text,
  Pressable,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { styles } from './HomeStyles';
import type { MiningSession } from '../../services/miningService';

const coinStackImage = require('../../assets/images/coin-stack.png');
const startCoinImage = require('../../assets/images/start-coin.png');

const formatTime = (seconds: number) => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const formatCoins = (coins: number) => {
  if (!Number.isFinite(coins)) return '0';
  if (coins >= 1_000_000) return `${(coins / 1_000_000).toFixed(2)}M`;
  if (coins >= 1_000) return `${(coins / 1_000).toFixed(2)}K`;
  if (coins >= 1) return coins.toFixed(2);
  return coins.toFixed(6);
};

type Props = {
  session: MiningSession | null;
  coins: number;
  remaining: number;
  loading: boolean;
  busy: boolean;
  isClaimable: boolean;
  onStart: () => void;
  onClaim: () => void;
};

const MiningHero: React.FC<Props> = ({
  session,
  coins,
  remaining,
  loading,
  busy,
  isClaimable,
  onStart,
  onClaim,
}) => {
  const startScale = useRef(new Animated.Value(1)).current;
  const timerScale = useRef(new Animated.Value(1)).current;

  // Idle coin pulse
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(startScale, {
          toValue: 1.05,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(startScale, {
          toValue: 1.0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [startScale]);

  // Timer animation: Tick on change, pulse when claimable
  useEffect(() => {
    if (!session) {
      timerScale.setValue(1);
      return;
    }

    if (isClaimable) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(timerScale, {
            toValue: 1.12,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(timerScale, {
            toValue: 1.0,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      );
      loop.start();
      return () => loop.stop();
    }

    // Animation when time ticks (every second)
    Animated.sequence([
      Animated.timing(timerScale, {
        toValue: 1.08,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(timerScale, {
        toValue: 1.0,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [session, isClaimable, remaining, timerScale]);

  const onPress = !session ? onStart : isClaimable ? onClaim : undefined;

  return (
    <View style={styles.miningWrap}>
      <View style={styles.coinField}>
        <FastImage source={coinStackImage} style={styles.floatingCoinA} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinB} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinC} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinD} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinE} resizeMode={FastImage.resizeMode.contain} />

        <View style={styles.orbitalRing} />

        <Pressable
          onPress={onPress}
          disabled={!onPress || busy || loading}
          style={styles.startCoinPress}
        >
          <Animated.View style={[styles.startCoin, { transform: [{ scale: startScale }] }]}>
            <FastImage
              source={startCoinImage}
              style={styles.startCoinImage}
              resizeMode={FastImage.resizeMode.cover}
            />
          </Animated.View>
        </Pressable>

        {session && (
          <View style={styles.timerWrap}>
            <Animated.Text style={[styles.timerText, { transform: [{ scale: timerScale }] }]}>
              {isClaimable ? 'READY TO CLAIM' : formatTime(remaining)}
            </Animated.Text>
          </View>
        )}
        {(loading || busy) && (
          <ActivityIndicator size="small" style={{ marginTop: 8 }} />
        )}
      </View>

      <Text style={styles.tapCopy}>
        {!session
          ? 'Tap to earn rewards'
          : isClaimable
          ? 'Tap the coin to claim your reward'
          : 'Mining in progress…'}
      </Text>
    </View>
  );
};

export default MiningHero;
