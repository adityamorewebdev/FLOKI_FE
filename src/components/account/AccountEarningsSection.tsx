import React from 'react';
import { Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { PROFILE_COLORS, styles } from '../../screens/account/AccountStyles';

export type EarningsBreakdown = {
  mining: number;
  dailyReward: number;
  giftReward: number;
  referralReward: number;
  lifetimeEarnings: number;
};

type AccountEarningsSectionProps = {
  earnings: EarningsBreakdown;
};

const formatAmount = (value: number | undefined) => (value ?? 0).toFixed(8);

const AccountEarningsSection: React.FC<AccountEarningsSectionProps> = ({ earnings }) => {
  const statCards = [
    {
      key: 'mining',
      title: 'Daily Mining',
      value: formatAmount(earnings.mining),
      icon: 'pickaxe',
    },
    {
      key: 'daily-reward',
      title: 'Daily Reward',
      value: formatAmount(earnings.dailyReward),
      icon: 'calendar-star',
    },
    {
      key: 'gift-reward',
      title: 'Gift Reward',
      value: formatAmount(earnings.giftReward),
      icon: 'gift-outline',
    },
    {
      key: 'referral',
      title: 'Referral FLOKI',
      value: formatAmount(earnings.referralReward),
      icon: 'account-group',
    },
    {
      key: 'lifetime',
      title: 'Lifetime Earnings',
      value: formatAmount(earnings.lifetimeEarnings),
      icon: 'rocket-launch',
    },
  ];

  return (
    <View style={styles.summarySection}>
      <View style={styles.summaryHeader}>
        <Text style={styles.summaryTitle}>FLOKI Earnings</Text>
        <Text style={styles.summaryOverline}>Activity Breakdown</Text>
      </View>

      <View style={styles.earningsPanel}>
        <View style={styles.earningsGrid}>
          {statCards.map(card => (
            <View
              key={card.key}
              style={[
                styles.earningsCard,
                card.key === 'lifetime' && styles.earningsCardWide,
              ]}
            >
              <View style={styles.earningsCardIconWrap}>
                <MaterialCommunityIcons
                  name={card.icon}
                  size={22}
                  color={PROFILE_COLORS.gold}
                />
              </View>

              <View style={styles.earningsCardContent}>
                <Text style={styles.earningsCardValue}>{card.value}</Text>
                <Text style={styles.earningsCardTicker}>FLOKI</Text>
                <Text style={styles.earningsCardTitle}>{card.title}</Text>
              </View>

              <View style={styles.earningsBadge}>
                <Text style={styles.earningsBadgeText}>Tracked</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default AccountEarningsSection;
