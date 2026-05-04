import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import DecorativeFrame from '../../components/home/DecorativeFrame';
import AdMobBanner from '../../components/common/AdMobBanner';
import LoadingScreen from '../../components/common/LoadingScreen';

import MiningHero from '../../components/home/MiningHero';
import PromoCards from '../../components/home/PromoCards';
import TimerSelectionModal, {
  type MiningTimerOption,
} from '../../components/home/TimerSelectionModal';
import UpgradeMiningModal from '../../components/home/UpgradeMiningModal';
import RewardClaimedModal from '../../components/rewards-screen/RewardClaimedModal';
// import StatsGrid from '../../components/home/StatsGrid';
import TopHeader from '../../components/home/TopHeader';
import { styles, COLORS } from '../../components/home/HomeStyles';
import { useInterstitialAd } from '../../hooks/useInterstitialAd';
import { useRewardedMiningAd } from '../../hooks/useRewardedMiningAd';

import {
  buildServerClock,
  claimMining,
  computeLiveCoins,
  fetchMiningStatus,
  startMining,
  updateMiningMultiplier,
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
  const [timerModalOpen, setTimerModalOpen] = useState(false);
  const [flowSpeedOpen, setFlowSpeedOpen] = useState(false);
  const [selectedTimer, setSelectedTimer] = useState<MiningTimerOption | null>(null);
  const [miningClaimed, setMiningClaimed] = useState<{ amount: string } | null>(null);
  const [dailyRefreshTrigger, setDailyRefreshTrigger] = useState(0);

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
    } catch {
      // Silent fail on initial status load; UI gracefully shows the idle state.
    } finally {
      setLoading(false);
    }
  }, [startTick, stopTick]);

  useEffect(() => {
    loadStatus();
    return () => stopTick();
  }, [loadStatus, stopTick]);

  useEffect(() => {
    if (!session || rewardStatus !== 'mining') return undefined;

    const statusRefresh = setInterval(() => {
      fetchMiningStatus()
        .then((active) => {
          if (!active) return;
          setSession(active);
          setRewardStatus(active.rewardStatus || 'mining');
          startTick(active);
        })
        .catch(() => {
          // Periodic refresh failure is non-fatal — keep prior state.
        });
    }, 20000);

    return () => clearInterval(statusRefresh);
  }, [rewardStatus, session, startTick]);

  const { showAd } = useInterstitialAd();
  const { showRewardedAd, showing: rewardedAdShowing } = useRewardedMiningAd();

  /* ---------- actions ---------- */

  const handleStart = useCallback(async () => {
    if (busy || session) return;
    setTimerModalOpen(true);
  }, [busy, session]);

  const handleTimerNext = useCallback((option: MiningTimerOption) => {
    setSelectedTimer(option);
    setTimerModalOpen(false);
    setFlowSpeedOpen(true);
  }, []);

  const handleMine = useCallback(async () => {
    if (busy || session || !selectedTimer) return;
    try {
      setBusy(true);
      setFlowSpeedOpen(false);
      const { adId } = await showRewardedAd();
      const active = await startMining({
        durationSeconds: selectedTimer.durationSeconds,
        multiplier: 1,
        adWatched: true,
        adId,
        unlockHistory: [
          {
            multiplier: 1,
            adId,
          },
        ],
      });
      setSession(active);
      setRewardStatus('mining');
      startTick(active);
    } catch (err: any) {
      Alert.alert('Mining', err?.message || 'Could not start mining.');
    } finally {
      setBusy(false);
    }
  }, [busy, selectedTimer, session, showRewardedAd, startTick]);

  const handleActiveMultiplierUpgrade = useCallback(async (multiplier: number) => {
    if (busy || !session || rewardStatus !== 'mining') return;
    try {
      setBusy(true);
      const { adId } = await showRewardedAd();
      const active = await updateMiningMultiplier({
        multiplier,
        adWatched: true,
        adId,
      });
      setSession(active);
      setRewardStatus('mining');
      startTick(active);
    } catch (err: any) {
      Alert.alert('Mining', err?.message || 'Could not update multiplier.');
    } finally {
      setBusy(false);
    }
  }, [busy, rewardStatus, session, showRewardedAd, startTick]);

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
      setMiningClaimed({ amount: (result?.reward || 0).toFixed(10) });

      // Trigger Interstitial Ad
      showAd();
    } catch (err: any) {
      Alert.alert('Mining', err?.message || 'Could not claim reward.');
    } finally {
      setBusy(false);
    }
  }, [busy, stopTick, showAd]);

  const handleClaimDaily = useCallback(async (dayNumber: number) => {
    if (busy) return;
    try {
      setBusy(true);
      const { adId } = await showRewardedAd();
      const { claimDailyReward } = await import('../../services/dailyRewardService');
      await claimDailyReward(dayNumber, { adWatched: true, adId });
      Alert.alert('Daily Reward', `Day ${dayNumber} reward claimed successfully!`);
    } catch (err: any) {
      Alert.alert('Daily Reward', err?.message || 'Could not claim daily reward.');
    } finally {
      setBusy(false);
    }
  }, [busy, showRewardedAd]);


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

            <PromoCards
              currentMultiplier={session?.currentMultiplier || 1}
              onMultiplierUpgrade={handleActiveMultiplierUpgrade}
              busy={busy || rewardedAdShowing}
              canUpgrade={!!session && rewardStatus === 'mining'}
            />

            <AdMobBanner />
            <View style={{ height: 15 }} />

            <MiningHero
              session={session}
              coins={coins}
              remaining={remaining}
              loading={loading}
              busy={busy}
              isClaimable={isClaimable}
              onStart={handleStart}
              onClaim={handleClaim}
              onClaimDaily={handleClaimDaily}
              refreshTrigger={dailyRefreshTrigger}
            />
          </View>
        </ScrollView>

        <TimerSelectionModal
          visible={timerModalOpen}
          onClose={() => setTimerModalOpen(false)}
          onNext={handleTimerNext}
        />

        <UpgradeMiningModal
          visible={flowSpeedOpen}
          onClose={() => setFlowSpeedOpen(false)}
          onMine={handleMine}
          actionLabel="MINE"
        />

        <RewardClaimedModal
          visible={miningClaimed !== null}
          amount={miningClaimed?.amount ?? ''}
          ribbonLabel="MINING CLAIMED"
          headerLabel="SESSION REWARD"
          tagline="Start a new session to mine more!"
          ctaLabel="CLAIM"
          onClose={() => setMiningClaimed(null)}
        />

        <LoadingScreen
          visible={loading || busy || rewardedAdShowing}
          overlay
          message={busy ? 'Please wait…' : 'Loading mining status…'}
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
