import React from 'react';
import { View, Text } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { styles } from './HomeStyles';

const TopHeader: React.FC = () => {
  return (
    <View style={styles.statusRow}>
      {/* Floki Pill */}
      <View style={styles.statusPill}>
        <Text style={styles.statusMain}>0,0000</Text>
        <Text style={styles.statusAccent}>FLOKI</Text>
        <Text style={styles.statusPillIcon}>⚡</Text>
      </View>

      {/* Gem Pill */}
      <View style={styles.statusPill}>
        <Text style={styles.statusPillIcon}>💎</Text>
        <Text style={styles.statusMain}>336.755</Text>
      </View>

      {/* Avatar Chip */}
      <View style={styles.avatarChip}>
        <FastImage
          source={{ uri: 'https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F25-35%2FEuropean%2F2' }}
          style={styles.avatarImage}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
    </View>
  );
};

export default TopHeader;
