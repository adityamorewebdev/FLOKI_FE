import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeStyles';

const StatsGrid: React.FC = () => {
  return (
    <View style={styles.statsGrid}>
      {/* Daily Earnings */}
      <View style={styles.statCard}>
      </View>

      {/* Status */}
      <View style={styles.statCard}>
      </View>
    </View>
  );
};
export default StatsGrid;
