import React from 'react';
import { Pressable, Text } from 'react-native';
import Shimmer from '../common/Shimmer';
import { styles } from './MenuInfoContent.styles';

type Props = {
  label: string;
  onPress: () => void;
};

const MenuInfoCTA: React.FC<Props> = ({ label, onPress }) => (
  <Pressable onPress={onPress}>
    <Shimmer style={styles.cta} duration={1800}>
      <Text style={styles.ctaText}>{label}</Text>
    </Shimmer>
  </Pressable>
);

export default MenuInfoCTA;
