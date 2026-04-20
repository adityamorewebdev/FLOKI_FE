import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { styles } from './HomeStyles';

type Props = {
  coins: number;
  isMining: boolean;
  showCoins?: boolean;
};

const DEFAULT_AVATAR =
  'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F6ca6c04b-5186-44b1-b149-96084d349959?alt=media&token=09df017e-c0c3-45d4-b28e-0ec4a31d61fc';

const formatPillCoins = (coins: number): string => {
  if (!Number.isFinite(coins) || coins <= 0) return '0.00000000';
  if (coins >= 1_000_000) return `${(coins / 1_000_000).toFixed(8)}M`;
  if (coins >= 1_000) return `${(coins / 1_000).toFixed(8)}K`;
  return coins.toFixed(8);
};

const TopHeader: React.FC<Props> = ({ coins, showCoins = true }) => {
  const [photoURL, setPhotoURL] = useState<string | null>(
    auth().currentUser?.photoURL ?? null,
  );

  useEffect(() => {
    const unsub = auth().onAuthStateChanged((user: FirebaseAuthTypes.User | null) => {
      setPhotoURL(user?.photoURL ?? null);
    });
    return unsub;
  }, []);

  const displayCoins = showCoins ? coins : 0;
  const avatarUri = photoURL || DEFAULT_AVATAR;

  return (
    <View style={styles.statusRowWrap}>
      <View style={styles.statusPill}>
        <Text style={styles.statusMain}>
          {formatPillCoins(displayCoins)}
        </Text>
        <Text style={styles.statusAccent}>FLOKI</Text>
        <Text style={styles.statusPillIcon}>⚡</Text>
      </View>

      {/* Avatar Chip */}
      <View style={styles.avatarChip}>
        <FastImage
          source={{ uri: avatarUri }}
          style={styles.avatarImage}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
    </View>
  );

};

export default TopHeader;
