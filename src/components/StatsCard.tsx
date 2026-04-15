import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatsCardProps {
  title: string;
  value: string;
}

const StatsCard = ({ title, value }: StatsCardProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default StatsCard;

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#1a1f2e',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  title: {
    color: '#aaa',
    fontSize: 12,
  },
  value: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
});