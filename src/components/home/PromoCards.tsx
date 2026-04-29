import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';
import UpgradeMultiplierModal from './UpgradeMultiplierModal';
import UpgradeMiningModal from './UpgradeMiningModal';

type Props = {
  currentMultiplier?: number;
  onMultiplierUpgrade?: (multiplier: number) => void | Promise<void>;
  busy?: boolean;
  canUpgrade?: boolean;
};

const PromoCards: React.FC<Props> = ({
  currentMultiplier = 1,
  onMultiplierUpgrade,
  busy = false,
  canUpgrade = false,
}) => {
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [miningModalOpen, setMiningModalOpen] = useState(false);

  return (
    <View style={styles.ctaRow}>
      {/* Multiplier Card */}
      <Pressable
        style={styles.promoCardPress}
        onPress={() => canUpgrade && setUpgradeOpen(true)}
      >
        <Shimmer style={[styles.goldCard, styles.multiplierBg]}>
          <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
          <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
          <Text style={styles.goldCardTitle}>x{currentMultiplier}</Text>
          <Text style={styles.goldCardCopy}>
            {canUpgrade
              ? `Boost your mining${'\n'}Unlock next multiplier`
              : `Start mining first${'\n'}to unlock upgrades`}
          </Text>
          <View style={styles.goldCardIcon}>
            <Text style={styles.promoIcon}>↗</Text>
          </View>
        </Shimmer>
      </Pressable>

      {/* Speed Card */}
      <Pressable style={styles.promoCardPress} onPress={() => setMiningModalOpen(true)}>
        <Shimmer style={[styles.goldCard, styles.speedBg]}>
          <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
          <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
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
        currentMultiplier={currentMultiplier}
        busy={busy}
        onUpgrade={(multiplier) => {
          setUpgradeOpen(false);
          onMultiplierUpgrade?.(multiplier);
        }}
      />
      
      <UpgradeMiningModal
        visible={miningModalOpen}
        onClose={() => setMiningModalOpen(false)}
      />
    </View>
  );
};

export default PromoCards;
