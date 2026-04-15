import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeStyles';

const StatsGrid: React.FC = () => {
  return (
    <View style={styles.statsGrid}>
      {/* Mining Speed */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Mining Speed</Text>
        <Text style={styles.statValue}>1 KH/s</Text>
      </View>

      {/* Multiplier */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Multiplier</Text>
        <Text style={styles.statValue}>x1</Text>
      </View>

      {/* Daily Earnings */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Daily Earnings</Text>
        <Text style={styles.statValue}>$12.58</Text>
      </View>

      {/* Status */}
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>Status</Text>
        <Text style={[styles.statValue, styles.successValue]}>Active</Text>
      </View>
    </View>
  );
};

export default StatsGrid;
