import React from 'react';
import { Pressable, Text } from 'react-native';
import Shimmer from '../common/Shimmer';
import { styles } from './MenuInfoContent.styles';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

const MenuInfoCTA: React.FC<Props> = ({ label, onPress, disabled = false }) => (
  <Pressable onPress={onPress} disabled={disabled}>
    <Shimmer
      style={[styles.cta, disabled && styles.ctaDisabled]}
      duration={1800}
    >
      <Text style={styles.ctaText}>{label}</Text>
    </Shimmer>
  </Pressable>
);

export default MenuInfoCTA;
