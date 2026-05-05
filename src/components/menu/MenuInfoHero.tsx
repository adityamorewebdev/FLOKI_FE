import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { styles } from './MenuInfoContent.styles';

type Props = {
  icon: string;
  chips?: string[];
  iconSize?: number;
  compact?: boolean;
};

const CHIP_STYLES = [
  styles.chipTop,
  styles.chipLeft,
  styles.chipRight,
  styles.chipBottom,
];

const MenuInfoHero: React.FC<Props> = ({
  icon,
  chips = [],
  iconSize = 42,
  compact = false,
}) => (
  <View style={[styles.heroWrap, compact && styles.compactHeroWrap]}>
    {chips.map((chip, index) => (
      <View key={chip} style={[styles.chip, CHIP_STYLES[index]]}>
        <Text style={styles.chipText}>{chip}</Text>
      </View>
    ))}
    <View style={[styles.iconCore, compact && styles.compactIconCore]}>
      <MaterialCommunityIcons
        name={icon}
        size={iconSize}
        color={colors.text.onGold}
      />
    </View>
  </View>
);

export default MenuInfoHero;
