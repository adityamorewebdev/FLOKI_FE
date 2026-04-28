import React, { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  SafeAreaView,
  View,
  ScrollView,
  Text,
  Pressable,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import ScreenBackground from '../../components/common/ScreenBackground';
import TopBanner from '../../components/rewards-screen/TopBanner';
import RewardClaimedModal from '../../components/rewards-screen/RewardClaimedModal';
import LoadingScreen from '../../components/common/LoadingScreen';
import Shimmer from '../../components/common/Shimmer';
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
  centered = false,
}: {
  day: number;
  status: 'locked' | 'unlocked' | 'claimed';
  amount: string;
  onClaim: (day: number) => void;
  loading: boolean;
  centered?: boolean;
}) => {
  const isClaimed = status === 'claimed';
  const isUnlocked = status === 'unlocked';
  const isLocked = status === 'locked';

  const cardContent = (
    <>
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
    </>
  );

  return (
    <View style={[styles.cardSlot, centered && styles.cardSlotCentered]}>
      <Pressable
        onPress={() => isUnlocked && onClaim(day)}
        disabled={!isUnlocked || loading}
        style={({ pressed }) => [
          styles.cardOuter,
          isUnlocked && styles.cardOuterActive,
          pressed && { opacity: 0.8 },
        ]}
      >
        {isUnlocked ? (
          <Shimmer style={styles.cardShimmerWrap}>{cardContent}</Shimmer>
        ) : (
          cardContent
        )}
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
  const [claimedInfo, setClaimedInfo] = useState<{ day: number; amount: string } | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      setLoading(true);
      const data = (await fetchDailyRewardStatus()) as any;
      setRewardData(data);
    } catch {
      Alert.alert('Error', 'Failed to load daily rewards status.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  useFocusEffect(
    useCallback(() => {
      const interval = setInterval(() => {
        fetchDailyRewardStatus()
          .then((data) => setRewardData(data as any))
          .catch(() => {
            // Silent — keep last-known reward data.
          });
      }, 2000);
      return () => clearInterval(interval);
    }, []),
  );

  const getDayAmount = (dayIndex: number) => {
    if (!rewardData) return '0.0000000000';
    const multiplier = rewardData.multipliers[dayIndex] || 0;
    const value = multiplier * rewardData.coinPrice;
    return value.toFixed(10);
  };

  const handleClaim = async (day: number) => {
    try {
      setClaimingDay(day);
      await claimDailyReward(day);
      const amount = getDayAmount(day - 1);
      setClaimedInfo({ day, amount });
      await loadStatus();
    } catch (err: any) {
      Alert.alert('Claim Failed', err.message);
    } finally {
      setClaimingDay(null);
    }
  };

  return (
    <ScreenBackground variant="reward">
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <TopBanner />

          <View style={styles.belowBannerWrap}>
            <View style={styles.sectionTitleGroup}>
              <View style={styles.sectionHeaderWrap}>
                <View style={styles.sectionHeaderLine} />
                <Text style={styles.sectionHeaderText}>DAILY REWARDS</Text>
                <View style={styles.sectionHeaderLine} />
              </View>
              <Text style={styles.sectionSubText}>
                Return each day to claim your tribute
              </Text>
            </View>

            {rewardData ? (
              <View style={styles.grid}>
                {rewardData.status.map((item, index) => (
                  <DailyRewardCard
                    key={item.day}
                    day={item.day}
                    status={item.status}
                    amount={getDayAmount(index)}
                    onClaim={handleClaim}
                    loading={claimingDay === item.day}
                    centered={item.day === 7}
                  />
                ))}
              </View>
            ) : null}
          </View>
        </ScrollView>
      </SafeAreaView>
      <RewardClaimedModal
        visible={claimedInfo !== null}
        day={claimedInfo?.day ?? 0}
        amount={claimedInfo?.amount ?? ''}
        onClose={() => setClaimedInfo(null)}
      />
      <LoadingScreen
        visible={(loading && !rewardData) || claimingDay !== null}
        overlay
        message={claimingDay !== null ? 'Claiming reward…' : 'Loading daily rewards…'}
      />
    </ScreenBackground>
  );
};

export default RewardsScreen;
