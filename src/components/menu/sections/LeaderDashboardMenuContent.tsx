import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import { ASSET_URIS } from '../../../utils/constants';
import {
  fetchLeaderboard,
  type LeaderboardEntry,
} from '../../../services/miningService';

type Props = {
  onClose: () => void;
};

const DEFAULT_AVATAR = ASSET_URIS.LEADERBOARD_DEFAULT_AVATAR;


const formatEarned = (value: number): string => {
  if (!Number.isFinite(value)) return '0.000000';
  return value.toFixed(6);
};

const LeaderRow: React.FC<{ item: LeaderboardEntry }> = ({ item }) => (
  <View style={styles.leaderRow}>
    <Text style={styles.leaderRank}>#{item.rank}</Text>
    <Image
      source={{ uri: item.imageUrl || DEFAULT_AVATAR }}
      style={styles.leaderAvatar}
    />
    <Text style={styles.leaderName} numberOfLines={1}>
      {item.name}
    </Text>
    <Text style={styles.leaderEarned}>{formatEarned(item.totalEarned)}</Text>
  </View>
);

const LeaderDashboardMenuContent: React.FC<Props> = ({ onClose }) => {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const list = await fetchLeaderboard(10);
        if (!cancelled) setEntries(list);
      } catch (err: any) {
        if (!cancelled) setError(err?.message || 'Could not load leaderboard.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <MenuInfoHeader
        title="Leaderboard"
        subtitle="Top 10 miners by lifetime earnings — mining, daily, bonus, and referrals."
        onClose={onClose}
      />

      {loading ? (
        <ActivityIndicator
          color={premiumColors.goldLight}
          style={{ marginVertical: 32 }}
        />
      ) : error ? (
        <Text style={styles.emptyInline}>{error}</Text>
      ) : entries.length === 0 ? (
        <View style={{ alignItems: 'center', marginVertical: 24 }}>
          <MaterialCommunityIcons
            name="trophy-outline"
            size={42}
            color={premiumColors.goldLight}
            style={{ opacity: 0.55, marginBottom: 12 }}
          />
          <Text style={styles.emptyInline}>No ranked miners yet.</Text>
        </View>
      ) : (
        <View style={{ marginTop: 8 }}>
          {entries.map((item) => (
            <LeaderRow key={`${item.rank}-${item.email}`} item={item} />
          ))}
        </View>
      )}
    </>
  );
};

export default LeaderDashboardMenuContent;
