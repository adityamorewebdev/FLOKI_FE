import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';
import UpgradeMultiplierModal from './UpgradeMultiplierModal';
import UpgradeMiningModal from './UpgradeMiningModal';

const PromoCards: React.FC = () => {
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [miningModalOpen, setMiningModalOpen] = useState(false);

  return (
    <View style={styles.ctaRow}>
      {/* Multiplier Card */}
      <Pressable style={styles.promoCardPress} onPress={() => setUpgradeOpen(true)}>
        <Shimmer style={[styles.goldCard, styles.multiplierBg]}>
          <Text style={styles.goldCardTitle}>x1</Text>
          <Text style={styles.goldCardCopy}>
            Boost your mining{'\n'}Upgrade Multiplier
          </Text>
          <View style={styles.goldCardIcon}>
            <Text style={styles.promoIcon}>↗</Text>
          </View>
        </Shimmer>
      </Pressable>

      {/* Speed Card */}
      <Pressable style={styles.promoCardPress} onPress={() => setMiningModalOpen(true)}>
        <Shimmer style={[styles.goldCard, styles.speedBg]}>
          <Text style={styles.cardMutedText}>Current Speed</Text>
          <Text style={[styles.goldCardTitle, styles.goldCardTitleTight]}>1 KH/s</Text>
          <Text style={[styles.cardMutedText, styles.cardMutedTextSm]}>Purchase Speed</Text>
          <View style={styles.goldCardIcon}>
            <Text style={styles.promoIconSmall}>⏱</Text>
          </View>
        </Shimmer>
      </Pressable>

      <UpgradeMultiplierModal
        visible={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
      />
      
      <UpgradeMiningModal
        visible={miningModalOpen}
        onClose={() => setMiningModalOpen(false)}
      />
    </View>
  );
};

export default PromoCards;
