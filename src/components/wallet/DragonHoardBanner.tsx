import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './styles';
import { colors } from '../../theme';

type Props = {
  overline?: string;
  title?: string;
  imageUri?: string;
  onPress?: () => void;
};

const DEFAULT_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD8f8jh3vech8aMLwoEy-Yn17fS2DizSK3iQrjLcMT-cwcVh0jSPu1_TSSHldxeNbJuj6lj4YaWXJftA1gEWlCe8Xam2kUQDyb5canvaBGA4ug_w4dL95D-6M_9x-Ad2M04iMaS2h_0qGxq659h3RJGwrQ8MiSwIMS_R9ybmV3Q469vOVQQYMNQdCRbc2OsmPxCizze434HrXhQGKMOTiV0gmYCQQFJ3UkcGRsbCDlx88m63XkxqpwB9WtCgUXC8DwC9ay-VguxPyU';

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
