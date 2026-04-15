import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { styles } from './HomeStyles';
import { palette } from '../../theme';

const PromoCards: React.FC = () => {
  return (
    <View style={styles.ctaRow}>
      {/* Multiplier Card */}
      <View style={[styles.goldCard, localStyles.multiplierBg]}>
        <Text style={styles.goldCardTitle}>x1</Text>
        <Text style={styles.goldCardCopy}>
          Boost your mining{'\n'}Upgrade Multiplier
        </Text>
        <View style={styles.goldCardIcon}>
          <Text style={{ fontSize: 44, color: palette.promoIconInk }}>↗</Text>
        </View>
      </View>

      {/* Speed Card */}
      <View style={[styles.goldCard, localStyles.speedBg]}>
        <Text style={styles.cardMutedText}>Current Speed</Text>
        <Text style={[styles.goldCardTitle, { marginBottom: 2 }]}>1 KH/s</Text>
        <Text style={[styles.cardMutedText, { fontSize: 11 }]}>Purchase Speed</Text>
        <View style={styles.goldCardIcon}>
          <Text style={{ fontSize: 38, color: palette.promoIconInk }}>⏱</Text>
        </View>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  multiplierBg: {
    backgroundColor: palette.promoMultiplierBg,
  },
  speedBg: {
    backgroundColor: palette.promoSpeedBg,
  },
});

export default PromoCards;
