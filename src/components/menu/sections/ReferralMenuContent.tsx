import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Text,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { premiumColors } from '../../../theme';
import { styles } from '../MenuInfoContent.styles';
import MenuInfoHeader from '../MenuInfoHeader';
import {
  fetchReferralSummary,
  type ReferralSummary,
} from '../../../services/referralService';

type Props = {
  onClose: () => void;
};

const formatTimeAgo = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHr < 24) return `${diffHr} hours ago`;
  return `${diffDay} days ago`;
};

const ReferralMenuContent: React.FC<Props> = ({ onClose }) => {
  const [data, setData] = useState<ReferralSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const summary = await fetchReferralSummary();
        if (!cancelled) setData(summary);
      } catch (err: any) {
        if (!cancelled) setError(err?.message || 'Could not load referrals.');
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
        title="Referrals"
        subtitle="Invite miners with your code and earn on their activity."
        onClose={onClose}
      />

      {loading ? (
        <ActivityIndicator
          color={premiumColors.goldLight}
          style={{ marginVertical: 32 }}
        />
      ) : error ? (
        <Text style={styles.emptyInline}>{error}</Text>
      ) : !data ? (
        <Text style={styles.emptyInline}>No referral data available.</Text>
      ) : (
        <>
          <View style={styles.referralCard}>
            <Text style={styles.referralOverline}>Referral Code</Text>
            <Text style={styles.referralCode}>{data.referralCode || '—'}</Text>
            <Text style={styles.referralLink} numberOfLines={1}>
              {data.referralLink || 'Generating referral link'}
            </Text>
          </View>

          <View style={styles.referralStats}>
            <View style={styles.referralStatCard}>
              <Text style={styles.referralStatValue}>
                {data.totalReferredUsers || 0}
              </Text>
              <Text style={styles.referralStatLabel}>Total Users</Text>
            </View>
            <View style={styles.referralStatCard}>
              <Text style={styles.referralStatValue}>
                {(data.totalReferralEarnings || 0).toFixed(4)}
              </Text>
              <Text style={styles.referralStatLabel}>Earnings</Text>
            </View>
          </View>

          <Text style={styles.sectionOverlineText}>Active Referred Users</Text>
          {data.activeReferredUsers.length === 0 ? (
            <Text style={styles.emptyInline}>No active referrals yet.</Text>
          ) : (
            data.activeReferredUsers.map((item) => (
              <View key={item.id} style={styles.txRow}>
                <View style={styles.txIcon}>
                  <MaterialCommunityIcons
                    name="account-check"
                    size={18}
                    color={premiumColors.goldLight}
                  />
                </View>
                <View style={styles.txBody}>
                  <Text style={styles.txTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.txSub} numberOfLines={1}>
                    {item.email}
                  </Text>
                </View>
              </View>
            ))
          )}

          <Text style={styles.sectionOverlineText}>Referral Earnings</Text>
          {data.recentTransactions.length === 0 ? (
            <Text style={styles.emptyInline}>No referral earnings yet.</Text>
          ) : (
            data.recentTransactions.map((item) => (
              <View key={item.id} style={styles.txRow}>
                <View style={styles.txIcon}>
                  <MaterialCommunityIcons
                    name="cash-plus"
                    size={18}
                    color={premiumColors.goldLight}
                  />
                </View>
                <View style={styles.txBody}>
                  <Text style={styles.txTitle} numberOfLines={1}>
                    {item.referredUser.name}
                  </Text>
                  <Text style={styles.txSub} numberOfLines={1}>
                    {formatTimeAgo(item.createdAt)}
                  </Text>
                </View>
                <Text style={styles.txAmount}>
                  +{item.amountEarned.toFixed(4)}
                </Text>
              </View>
            ))
          )}
        </>
      )}
    </>
  );
};

export default ReferralMenuContent;
