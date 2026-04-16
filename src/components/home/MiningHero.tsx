import React, { useEffect, useRef, useState } from 'react';
import { Animated, View, Text, Pressable } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { styles } from './HomeStyles';

const coinStackImage = require('../../assets/images/coin-stack.png');
const startCoinImage = require('../../assets/images/start-coin.png');

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const MiningHero: React.FC = () => {
  const startScale = useRef(new Animated.Value(1)).current;
  const timerScale = useRef(new Animated.Value(1)).current;
  const timerAnim = useRef<Animated.CompositeAnimation | null>(null);
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(startScale, { toValue: 1.05, duration: 900, useNativeDriver: true }),
        Animated.timing(startScale, { toValue: 1.0, duration: 900, useNativeDriver: true }),
      ]),
    ).start();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (timerAnim.current) {
        timerAnim.current.stop();
      }
    };
  }, [startScale]);

  const startTimer = () => {
    if (timerRef.current) {
      return;
    }

    setTimerSeconds(59 * 60 + 21);

    timerAnim.current = Animated.loop(
      Animated.sequence([
        Animated.timing(timerScale, { toValue: 1.08, duration: 800, useNativeDriver: true }),
        Animated.timing(timerScale, { toValue: 1.0, duration: 800, useNativeDriver: true }),
      ]),
    );
    timerAnim.current.start();

    timerRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev === null || prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          if (timerAnim.current) {
            timerAnim.current.stop();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <View style={styles.miningWrap}>
      <View style={styles.coinField}>
        {/* Floating Elements (Approximate positions from CSS) */}
        <FastImage source={coinStackImage} style={styles.floatingCoinA} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinB} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinC} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinD} resizeMode={FastImage.resizeMode.contain} />
        <FastImage source={coinStackImage} style={styles.floatingCoinE} resizeMode={FastImage.resizeMode.contain} />

        {/* Orbital Ring & Glow */}
        <View style={styles.orbitalRing} />

        {/* Start Coin */}
        <Pressable onPress={startTimer} style={styles.startCoinPress}>
          <Animated.View style={[styles.startCoin, { transform: [{ scale: startScale }] }]}>
            <FastImage
              source={startCoinImage}
              style={styles.startCoinImage}
              resizeMode={FastImage.resizeMode.cover}
            />
          </Animated.View>
        </Pressable>
        {timerSeconds !== null && (
          <Animated.Text style={[styles.timerText, { transform: [{ scale: timerScale }] }]}>
            {formatTime(timerSeconds)}
          </Animated.Text>
        )}
      </View>

      <Text style={styles.tapCopy}>Tap to earn rewards</Text>
    </View>
  );
};

export default MiningHero;
