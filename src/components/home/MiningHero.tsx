import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { styles, COLORS } from './HomeStyles';

const MiningHero: React.FC = () => {
  return (
    <View style={styles.miningWrap}>
      <View style={styles.coinField}>
        {/* Floating Elements (Approximate positions from CSS) */}
        <View style={[styles.floatingCoin, { width: 34, height: 22, top: 78, left: 42, transform: [{ rotate: '-28deg' }] }]} />
        <View style={[styles.floatingCoin, { width: 30, height: 30, top: 92, right: 40 }]} />
        <View style={[styles.floatingCoin, { width: 24, height: 16, top: 148, right: 16, transform: [{ rotate: '28deg' }] }]} />
        <View style={[styles.floatingCoin, { width: 26, height: 18, bottom: 102, left: 26, transform: [{ rotate: '18deg' }] }]} />
        <View style={[styles.floatingCoin, { width: 36, height: 24, bottom: 120, right: 28, transform: [{ rotate: '-26deg' }] }]} />
        <View style={[styles.floatingCoin, { width: 18, height: 18, bottom: 170, left: 8 }]} />

        {/* Floating Dots */}
        <View style={[styles.floatingDot, { top: 96, left: 82 }]} />
        <View style={[styles.floatingDot, { top: 142, right: 80, width: 10, height: 10, borderRadius: 5 }]} />
        <View style={[styles.floatingDot, { bottom: 118, right: 70, width: 6, height: 6, borderRadius: 3 }]} />
        <View style={[styles.floatingDot, { bottom: 156, left: 74 }]} />

        {/* Orbital Ring & Glow */}
        <View style={styles.orbitalRing}>
          <Text style={styles.runeText}>
            ᚠ ᚱ ᚢ ᚦ ᚨ ᚲ ᚷ ᚹ ᚺ ᚾ ᛁ ᛃ ᛇ ᛈ ᛉ ᛊ ᛏ ᛒ ᛖ ᛗ ᛚ ᛜ ᛟ
          </Text>
        </View>
        <View style={styles.centerGlow} />

        {/* Start Coin */}
        <View style={styles.startCoin}>
          <FastImage
            source={{ uri: 'https://storage.googleapis.com/banani-generated-images/generated-images/441f6b96-59ed-459f-b737-4b6164a52f60.jpg' }}
            style={styles.mascot}
            resizeMode={FastImage.resizeMode.contain}
          />
          <Text style={styles.startTitle}>START MINING</Text>
          <Text style={styles.startTime}>00:59:21</Text>
        </View>
      </View>

      <Text style={styles.tapCopy}>Tap to earn rewards</Text>
    </View>
  );
};

export default MiningHero;
