import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './MenuInfoContent.styles';

type Props = {
  title: string;
  subtitle: string;
  onClose: () => void;
};

const MenuInfoHeader: React.FC<Props> = ({ title, subtitle, onClose }) => (
  <>
    <View style={styles.header}>
      <View style={styles.headerSpacer} />
      <Text style={styles.title}>{title}</Text>
      <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
        <Text style={styles.closeTxt}>x</Text>
      </Pressable>
    </View>

    <Text style={styles.subtitle}>{subtitle}</Text>
  </>
);

export default MenuInfoHeader;
