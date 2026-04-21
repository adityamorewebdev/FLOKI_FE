import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './styles';
import { colors } from '../../theme';

import { ASSET_URIS } from '../../utils/constants';

type Props = {
  overline?: string;
  title?: string;
  imageUri?: string;
  onPress?: () => void;
};

const DEFAULT_IMAGE = ASSET_URIS.DRAGON_HOARD_BANNER;


const DragonHoardBanner: React.FC<Props> = ({
  overline = 'Legendary Offering',
  title = 'Up to 5 Lakhs for You',
  imageUri = DEFAULT_IMAGE,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress} style={styles.hoardBanner}>
      <Image
        source={{ uri: imageUri }}
        style={styles.hoardImage}
        resizeMode="cover"
      />
      <View style={styles.hoardScrim} />
      <View style={styles.hoardContent}>
        <Text style={styles.hoardOverline}>{overline}</Text>
        <Text style={styles.hoardTitle}>{title}</Text>
      </View>
      <View style={styles.hoardArrow}>
        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color={colors.border.goldHalo}
        />
      </View>
    </Pressable>
  );
};

export default DragonHoardBanner;
