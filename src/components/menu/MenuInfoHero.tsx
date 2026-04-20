import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../../theme';
import { styles } from './MenuInfoContent.styles';

type Props = {
  icon: string;
  chips?: string[];
};

const CHIP_STYLES = [
  styles.chipTop,
  styles.chipLeft,
  styles.chipRight,
  styles.chipBottom,
];

const MenuInfoHero: React.FC<Props> = ({ icon, chips = [] }) => (
  <View style={styles.heroWrap}>
    {chips.map((chip, index) => (
      <View key={chip} style={[styles.chip, CHIP_STYLES[index]]}>
        <Text style={styles.chipText}>{chip}</Text>
      </View>
    ))}
    <View style={styles.iconCore}>
      <MaterialCommunityIcons
        name={icon}
        size={42}
        color={colors.text.onGold}
      />
    </View>
  </View>
);

export default MenuInfoHero;
