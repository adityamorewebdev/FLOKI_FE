import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  View,
  Text,
  Pressable,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './HomeStyles';
import { premiumColors } from '../../theme';
import type { MiningSession } from '../../services/miningService';
import { fetchDailyRewardStatus, type DailyRewardStatus } from '../../services/dailyRewardService';
import { fetchTransactionHistory } from '../../services/miningService';

const coinStackImage = require('../../assets/images/coin-stack.png');
const startCoinImage = require('../../assets/images/start-coin.png');

const formatTime = (seconds: number) => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

type Props = {
  session: MiningSession | null;
  coins: number;
  remaining: number;
  loading: boolean;
  busy: boolean;
  isClaimable: boolean;
  onStart: () => void;
  onClaim: () => void;
  onClaimDaily?: (day: number) => void;
  refreshTrigger?: number;
};

const MiningHero: React.FC<Props> = ({
  session,
  coins,
  remaining,
  loading,
  busy,
  isClaimable,
  onStart,
  onClaim,
  onClaimDaily,
  refreshTrigger = 0,
}) => {
  const startScale = useRef(new Animated.Value(1)).current;
  const timerScale = useRef(new Animated.Value(1)).current;
  
  const [streak, setStreak] = React.useState<DailyRewardStatus[]>([]);
  const [realYield, setRealYield] = React.useState<{ day: string; value: number; active: boolean }[]>([]);
  const [weeklyTotal, setWeeklyTotal] = React.useState('0.00');

  // Load Real-time Data
  useEffect(() => {
    let mounted = true;
    const loadRealData = async () => {
      try {
        // 1. Fetch Daily Streak
        const dailyData = await fetchDailyRewardStatus();
        if (mounted) setStreak(dailyData.status);

        // 2. Fetch Earnings History for Graph
        const history = await fetchTransactionHistory();
        if (!mounted) return;

        // Group last 7 days
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const todayIdx = new Date().getDay();
        const last7Days = [];
        
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          const dayName = days[d.getDay()];
          
          const dayTotal = history
            .filter(t => t.createdDate.startsWith(dateStr))
            .reduce((sum, t) => sum + (t.reward || 0), 0);
          
          last7Days.push({
            day: dayName,
            value: dayTotal,
            active: d.getDay() === todayIdx,
            date: dateStr
          });
        }

        // Normalize values for graph (max height)
        const maxVal = Math.max(...last7Days.map(d => d.value), 0.1);
        const normalized = last7Days.map(d => ({
          ...d,
          value: d.value / maxVal
        }));

        setRealYield(normalized);
        
        // Weekly Total Calculation
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        const total = history
          .filter(t => new Date(t.createdDate) >= weekAgo)
          .reduce((sum, t) => sum + (t.reward || 0), 0);
        setWeeklyTotal(total.toFixed(2));

      } catch (e) {
        console.error('Failed to load real-time hero stats', e);
      }
    };

    loadRealData();
    return () => { mounted = false; };
  }, [session?.sessionId, refreshTrigger]);

  // Idle coin pulse
  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(startScale, {
          toValue: 1.05,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(startScale, {
          toValue: 1.0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [startScale]);

  // Timer animation
  useEffect(() => {
    if (!session) {
      timerScale.setValue(1);
      return;
    }

    if (isClaimable) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(timerScale, {
            toValue: 1.12,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(timerScale, {
            toValue: 1.0,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      );
      loop.start();
      return () => loop.stop();
    }

    Animated.sequence([
      Animated.timing(timerScale, {
        toValue: 1.08,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(timerScale, {
        toValue: 1.0,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [session, isClaimable, remaining, timerScale]);

  const onPress = !session ? onStart : isClaimable ? onClaim : undefined;

  return (
    <View style={styles.miningWrap}>
      <View style={styles.coinField}>
        {[0, 72, 144, 216, 288].map((angle, index) => {
          const radius = 120;
          const radian = ((angle - 90) * Math.PI) / 180;
          const x = radius * Math.cos(radian);
          const y = radius * Math.sin(radian);
          
          return (
            <FastImage
              key={`coin-${index}`}
              source={coinStackImage}
              style={[
                styles.orbitalCoin,
                {
                  transform: [
                    { translateX: x },
                    { translateY: y },
                  ],
                },
              ]}
              resizeMode={FastImage.resizeMode.contain}
            />
          );
        })}

        <View style={styles.orbitalRing} />

        <Pressable
          onPress={onPress}
          disabled={!onPress || busy || loading}
          style={styles.startCoinPress}
        >
          <Animated.View style={[styles.startCoin, { transform: [{ scale: startScale }] }]}>
            <FastImage
              source={startCoinImage}
              style={styles.startCoinImage}
              resizeMode={FastImage.resizeMode.cover}
            />
          </Animated.View>
        </Pressable>
      </View>

      {session && (
        <View style={styles.timerWrap}>
          <Animated.Text style={[styles.timerText, { transform: [{ scale: timerScale }] }]}>
            {isClaimable ? 'READY TO CLAIM' : formatTime(remaining)}
          </Animated.Text>
        </View>
      )}

      {(loading || busy) && (
        <ActivityIndicator size="small" style={{ marginTop: 8 }} />
      )}

      <Text style={styles.tapCopy}>
        {!session
          ? 'Tap to earn rewards'
          : isClaimable
            ? 'Tap the coin to claim your reward'
            : 'Mining in progress…'}
      </Text>

      {/* Daily Check-in Streak Calendar */}
      <View style={styles.streakContainer}>
        <View style={styles.streakCard}>
          <View style={styles.streakTitleRow}>
            <Text style={styles.streakTitle}>DAILY STREAK</Text>
            <View style={styles.megaBadge}>
              <Text style={styles.megaBadgeText}>DAY 7: MEGA REWARD</Text>
            </View>
          </View>
          
          <View style={styles.streakRow}>
            {(streak.length > 0 ? streak : Array.from({ length: 7 }).map((_, i) => ({ day: i + 1, status: 'locked' as const }))).map((item, idx) => {
              const isClaimed = item.status === 'claimed';
              const isUnlocked = item.status === 'unlocked';
              return (
                <Pressable
                  key={idx}
                  style={styles.streakItem}
                  onPress={() => {
                    if (isUnlocked && onClaimDaily) {
                      onClaimDaily(item.day);
                    }
                  }}
                  disabled={!isUnlocked || busy}
                >
                  <View style={[styles.streakToken, (isClaimed || isUnlocked) && styles.streakTokenActive]}>
                    <MaterialCommunityIcons 
                      name={isClaimed ? 'check-decagram' : idx === 6 ? 'gift' : 'star'} 
                      size={16} 
                      color={isClaimed || isUnlocked ? premiumColors.goldLight : 'rgba(255,255,255,0.2)'} 
                    />
                  </View>
                  <Text style={[styles.streakDayText, (isClaimed || isUnlocked) && styles.streakDayTextActive]}>
                    Day {item.day}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* Yield Performance Monitor */}
      <View style={styles.yieldContainer}>
        <View style={styles.yieldCard}>
          <View style={styles.yieldHeader}>
            <Text style={styles.yieldTitle}>YIELD PERFORMANCE</Text>
            <View style={styles.yieldTotalWrap}>
              <Text style={styles.yieldTotalValue}>{weeklyTotal} FLOKI</Text>
              <Text style={styles.yieldTotalLabel}>TOTAL WEEKLY YIELD</Text>
            </View>
          </View>

          <View style={styles.graphContainer}>
            <View style={[styles.gridLine, { bottom: '25%' }]} />
            <View style={[styles.gridLine, { bottom: '50%' }]} />
            <View style={[styles.gridLine, { bottom: '75%' }]} />
            
            {(realYield.length > 0 ? realYield : Array.from({ length: 7 }).map((_, i) => ({ day: '...', value: 0.1, active: false }))).map((item, idx) => (
              <View key={idx} style={styles.graphBarWrap}>
                <View 
                  style={[
                    styles.graphBar, 
                    { height: `${Math.max(0.05, item.value) * 100}%` },
                    item.active && styles.graphBarActive
                  ]} 
                />
                <Text style={[styles.graphLabel, item.active && styles.graphLabelActive]}>
                  {item.day}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

export default MiningHero;
