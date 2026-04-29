import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { styles } from './HomeStyles';
import GradientAvatar from '../common/GradientAvatar';

type Props = {
  coins: number;
  isMining: boolean;
  showCoins?: boolean;
};

const formatPillCoins = (coins: number): string => {
  if (!Number.isFinite(coins) || coins <= 0) return '0.00000000';
  if (coins >= 1_000_000) return `${(coins / 1_000_000).toFixed(8)}M`;
  if (coins >= 1_000) return `${(coins / 1_000).toFixed(8)}K`;
  return coins.toFixed(8);
};

const TopHeader: React.FC<Props> = ({ coins, showCoins = true }) => {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(
    auth().currentUser,
  );

  useEffect(() => {
    const unsub = auth().onAuthStateChanged((u) => setUser(u));
    return unsub;
  }, []);

  const displayCoins = showCoins ? coins : 0;
  const photoURL = user?.photoURL ?? null;
  const seed = user?.email || user?.displayName || 'floki';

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
        {photoURL ? (
          <FastImage
            source={{ uri: photoURL }}
            style={styles.avatarImage}
            resizeMode={FastImage.resizeMode.cover}
          />
        ) : (
          <GradientAvatar
            seed={seed}
            size={40}
            borderRadius={20}
            style={styles.avatarImage}
          />
        )}
      </View>
    </View>
  );

};

export default TopHeader;
