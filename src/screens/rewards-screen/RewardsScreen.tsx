import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  ScrollView,
  Text,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ScreenBackground from '../../components/common/ScreenBackground';
import CenterHero from '../../components/rewards-screen/CenterHero';
import TopBanner from '../../components/rewards-screen/TopBanner';
import { styles } from '../../components/rewards-screen/styles';
import {
  fetchDailyRewardStatus,
  claimDailyReward,
  DailyRewardStatus,
} from '../../services/dailyRewardService';
import { palette } from '../../theme';

const DailyRewardCard = ({
  day,
  status,
  amount,
  onClaim,
  loading,
}: {
  day: number;
  status: 'locked' | 'unlocked' | 'claimed';
  amount: string;
  onClaim: (day: number) => void;
  loading: boolean;
}) => {
  const isClaimed = status === 'claimed';
  const isUnlocked = status === 'unlocked';
  const isLocked = status === 'locked';

  return (
    <View style={styles.cardSlot}>
      <Pressable
        onPress={() => isUnlocked && onClaim(day)}
        disabled={!isUnlocked || loading}
        style={({ pressed }) => [
          styles.cardOuter,
          isUnlocked && styles.cardOuterActive,
          pressed && { opacity: 0.8 },
        ]}
      >
        <View style={styles.cardInner}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardDayText}>DAY {day}</Text>
          </View>

          <View style={styles.cardDivider} />

          <View style={styles.cardBody}>
            {isClaimed ? (
              <MaterialCommunityIcons name="check-circle" size={40} color={palette.successGreen} />
            ) : isLocked ? (
              <View style={styles.lockCoins}>
                <MaterialCommunityIcons name="lock" size={30} color={palette.amberDeep} />
              </View>
            ) : (
              <MaterialCommunityIcons name="gift" size={40} color={palette.gold} />
            )}
          </View>

          <View style={styles.cardFooter}>
            <Text style={isLocked ? styles.cardAmountLocked : styles.cardAmount}>
              {amount} FLOKI
            </Text>
          </View>
        </View>

        <View style={styles.cardCornerTL} />
        <View style={styles.cardCornerTR} />
        <View style={styles.cardCornerBL} />
        <View style={styles.cardCornerBR} />
      </Pressable>
    </View>
  );
};

const RewardsScreen = () => {
  const [loading, setLoading] = useState(true);
  const [claimingDay, setClaimingDay] = useState<number | null>(null);
  const [rewardData, setRewardData] = useState<{
    status: DailyRewardStatus[];
    coinPrice: number;
    multipliers: number[];
  } | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      setLoading(true);
      const data = (await fetchDailyRewardStatus()) as any;
      setRewardData(data);
    } catch (err: any) {
      console.warn('[DailyRewards] load failed:', err.message);
      Alert.alert('Error', 'Failed to load daily rewards status.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const handleClaim = async (day: number) => {
    try {
      setClaimingDay(day);
      await claimDailyReward(day);
      Alert.alert('Success', `Day ${day} reward claimed!`);
      await loadStatus();
    } catch (err: any) {
      Alert.alert('Claim Failed', err.message);
    } finally {
      setClaimingDay(null);
    }
  };

  const getDayAmount = (dayIndex: number) => {
    if (!rewardData) return '0.0000000000';
    const multiplier = rewardData.multipliers[dayIndex] || 0;
    const value = multiplier * rewardData.coinPrice;
    return value.toFixed(10);
  };

  return (
    <ScreenBackground variant="reward">
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <TopBanner />
          <CenterHero />

          <View style={{ alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ color: palette.bone, fontSize: 14, marginTop: 4 }}>
              Claim your hoard every 24 hours
            </Text>
          </View>

          {loading && !rewardData ? (
            <ActivityIndicator size="large" color={palette.gold} style={{ marginTop: 40 }} />
          ) : (
            <View style={styles.grid}>
              {rewardData?.status.map((item, index) => (
                <DailyRewardCard
                  key={item.day}
                  day={item.day}
                  status={item.status}
                  amount={getDayAmount(index)}
                  onClaim={handleClaim}
                  loading={claimingDay === item.day}
                />
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default RewardsScreen;
