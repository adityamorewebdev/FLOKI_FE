import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeStyles';

const StatsGrid: React.FC = () => {
  return (
    <View style={styles.statsGrid}>
      {/* Daily Earnings */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Current Earnings</Text>
        <Text style={styles.statValue}>$12.58</Text>
      </View>

      {/* Status */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Mining Status</Text>
        <Text style={[styles.statValue, styles.successValue]}>Active</Text>
      </View>
    </View>
  );
};
export default StatsGrid;
