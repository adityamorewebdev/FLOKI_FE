import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import DecorativeFrame from '../../components/home/DecorativeFrame';
import TelegramBanner from '../../components/home/TelegramBanner';
import MiningHero from '../../components/home/MiningHero';
import PromoCards from '../../components/home/PromoCards';
import StatsGrid from '../../components/home/StatsGrid';
import TopHeader from '../../components/home/TopHeader';
import { styles, COLORS } from '../../components/home/HomeStyles';
import {
  buildServerClock,
  claimMining,
  computeLiveCoins,
  fetchMiningStatus,
  startMining,
  type MiningSession,
  type RewardStatus,
} from '../../services/miningService';

const HomeScreen: React.FC = () => {
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const serverNowRef = useRef<() => number>(() => Date.now());

  const [session, setSession] = useState<MiningSession | null>(null);
  const [coins, setCoins] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [rewardStatus, setRewardStatus] = useState<RewardStatus>(null);

  /* ---------- tick logic ---------- */

  const stopTick = useCallback(() => {
    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }
  }, []);

  const startTick = useCallback(
    (active: MiningSession) => {
      stopTick();
      serverNowRef.current = buildServerClock(active);

      const update = () => {
        const now = serverNowRef.current();
        const endMs = new Date(active.endTime).getTime();
        const startMs = new Date(active.startTime).getTime();
        const remainingSec = Math.max(0, Math.floor((endMs - now) / 1000));
        const elapsedSec = Math.max(
          0,
          Math.min(
            Math.floor((now - startMs) / 1000),
            active.durationSeconds,
          ),
        );

        setRemaining(remainingSec);
        setCoins(computeLiveCoins(active, now));

        if (elapsedSec >= active.durationSeconds) {
          stopTick();
          setSession((prev) =>
            prev ? { ...prev, isComplete: true, isClaimable: true } : prev,
          );
          setRewardStatus('claim');
        }
      };

      update();
      tickRef.current = setInterval(update, 1000);
    },
    [stopTick],
  );

  /* ---------- load status on mount ---------- */

  const loadStatus = useCallback(async () => {
    try {
      setLoading(true);
      const active = await fetchMiningStatus();
      if (active) {
        setSession(active);
        setRewardStatus(active.rewardStatus || 'mining');
        startTick(active);
      } else {
        setSession(null);
        setCoins(0);
        setRemaining(0);
        stopTick();
      }
    } catch (err: any) {
      console.warn('[Mining] status load failed:', err?.message);
    } finally {
      setLoading(false);
    }
  }, [startTick, stopTick]);

  useEffect(() => {
    loadStatus();
    return () => stopTick();
  }, [loadStatus, stopTick]);

  /* ---------- actions ---------- */

  const handleStart = useCallback(async () => {
    if (busy || session) return;
    try {
      setBusy(true);
      const active = await startMining();
      setSession(active);
      setRewardStatus('mining');
      startTick(active);
    } catch (err: any) {
      Alert.alert('Mining', err?.message || 'Could not start mining.');
    } finally {
      setBusy(false);
    }
  }, [busy, session, startTick]);

  const handleClaim = useCallback(async () => {
    if (busy) return;
    try {
      setBusy(true);
      const result = await claimMining();
      stopTick();
      setSession(null);
      setCoins(0);
      setRemaining(0);
      setRewardStatus('claimed');
    } catch (err: any) {
      Alert.alert('Mining', err?.message || 'Could not claim reward.');
    } finally {
      setBusy(false);
    }
  }, [busy, stopTick]);

  const isClaimable = !!session && (session.isClaimable || remaining === 0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.screenRoot}>
        <DecorativeFrame />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentLayer}>
            <TopHeader coins={coins} isMining={rewardStatus === 'mining'} />

            <PromoCards />

            <MiningHero
              session={session}
              coins={coins}
              remaining={remaining}
              loading={loading}
              busy={busy}
              isClaimable={isClaimable}
              onStart={handleStart}
              onClaim={handleClaim}
            />

            <StatsGrid rewardStatus={rewardStatus} />

            <TelegramBanner />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
