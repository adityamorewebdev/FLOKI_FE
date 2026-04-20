import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeStyles';
import type { RewardStatus } from '../../services/miningService';

type Props = {
  rewardStatus: RewardStatus;
};

const getStatusText = (status: RewardStatus): string => {
  switch (status) {
    case 'mining':
      return 'Mining';
    case 'claim':
      return 'Mined';
    case 'claimed':
      return 'Claimed';
    case 'withdrawal':
      return 'Withdrawn';
    default:
      return 'Idle';
  }
};

const StatsGrid: React.FC<Props> = ({ rewardStatus }) => {
  const dynamicStatus = getStatusText(rewardStatus);

  return (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Mining Status</Text>
        <Text style={[styles.statValue, styles.successValue]}>
          {dynamicStatus}
        </Text>
      </View>
    </View>
  );
};

export default StatsGrid;