import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
  Pressable,
} from 'react-native';
import LottieView from 'lottie-react-native';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import ScreenBackground from '../../components/common/ScreenBackground';
import Shimmer from '../../components/common/Shimmer';
import GradientAvatar from '../../components/common/GradientAvatar';
import LoadingScreen from '../../components/common/LoadingScreen';
import AccountEarningsSection, {
  type EarningsBreakdown,
} from '../../components/account/AccountEarningsSection';
import Menu from '../../components/account/Menu';
import { PROFILE_COLORS, styles } from './AccountStyles';
import {
  AccountStats,
  fetchAccountStats,
  fetchTransactionHistory,
  type TransactionRecord,
} from '../../services/miningService';

const MENU_LOTTIE = require('../../assets/animations/Menu - Open and close.lottie');
const MENU_OPEN_START_FRAME = 0;
const MENU_OPEN_END_FRAME = 60;
const MENU_CLOSE_START_FRAME = 85;
const MENU_CLOSE_END_FRAME = 136;

const buildEarningsBreakdown = (transactions: TransactionRecord[]): EarningsBreakdown => {
  return transactions.reduce<EarningsBreakdown>(
    (acc, item) => {
      const reward = Number(item.reward) || 0;

      if (reward > 0) {
        acc.lifetimeEarnings += reward;
      }

      if (item.type === 'mining' && reward > 0) {
        acc.mining += reward;
      }

      if (item.type === 'daily_reward' && reward > 0) {
        acc.dailyReward += reward;
      }

      if (item.type === 'bonus' && reward > 0) {
        acc.giftReward += reward;
      }

      if (item.type === 'referral' && reward > 0) {
        acc.referralReward += reward;
      }

      return acc;
    },
    {
      mining: 0,
      dailyReward: 0,
      giftReward: 0,
      referralReward: 0,
      lifetimeEarnings: 0,
    },
  );
};

const AccountScreen: React.FC = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [stats, setStats] = useState<AccountStats | null>(null);
  const [earnings, setEarnings] = useState<EarningsBreakdown>({
    mining: 0,
    dailyReward: 0,
    giftReward: 0,
    referralReward: 0,
    lifetimeEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  const lottieRef = useRef<LottieView>(null);
  const directionRef = useRef<'open' | 'close' | null>(null);

  const openMenu = () => {
    setMenuVisible(true);
    directionRef.current = 'open';
    lottieRef.current?.play(MENU_OPEN_START_FRAME, MENU_OPEN_END_FRAME);
  };

  const closeMenu = () => {
    directionRef.current = 'close';
    lottieRef.current?.play(MENU_CLOSE_START_FRAME, MENU_CLOSE_END_FRAME);
  };

  const toggleMenu = () => {
    if (menuVisible) {
      closeMenu();
      return;
    }
    openMenu();
  };

  const handleAnimationFinish = (cancelled?: boolean) => {
    if (cancelled) return;
    if (directionRef.current === 'close') {
      setMenuVisible(false);
    }
    directionRef.current = null;
  };

  const loadData = useCallback(async () => {
    try {
      const user = auth().currentUser;
      setCurrentUser(user);

      const [statsResult, transactionsResult] = await Promise.allSettled([
        fetchAccountStats(),
        fetchTransactionHistory(),
      ]);

      if (statsResult.status === 'fulfilled') {
        setStats(statsResult.value);
      }

      if (transactionsResult.status === 'fulfilled') {
        setEarnings(buildEarningsBreakdown(transactionsResult.value));
      }
    } catch {
      // Stats fetch failed — fall through with null stats; UI already renders safely.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useFocusEffect(
    useCallback(() => {
      loadData();
      return undefined;
    }, [loadData]),
  );

  const userName = currentUser?.displayName || 'Floki User';
  const userPhoto = currentUser?.photoURL || null;
  const avatarSeed = currentUser?.email || userName;

  return (
    <ScreenBackground variant="account">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={PROFILE_COLORS.topbarBg} />

        <View style={styles.screenRoot}>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.content}>
              <View style={styles.profileHero}>
                <View style={styles.avatarShell}>
                  <Shimmer style={styles.avatarShimmerWrap}>
                    <View style={styles.avatarInner}>
                      {userPhoto ? (
                        <Image
                          style={styles.avatarImage}
                          source={{ uri: userPhoto }}
                          resizeMode="cover"
                          accessibilityLabel={`${userName} avatar`}
                        />
                      ) : (
                        <GradientAvatar
                          seed={avatarSeed}
                          size={72}
                          borderRadius={10}
                          style={styles.avatarImage}
                        />
                      )}
                    </View>
                  </Shimmer>
                </View>
                <Text style={styles.playerName}>{userName}</Text>
              </View>

              <Pressable style={styles.sectionCard}>
                <Text style={styles.sectionOverline}>TOTAL WITHDRAWAL</Text>
                <Text style={styles.treasuryValue} numberOfLines={1} adjustsFontSizeToFit>
                  {stats?.totalWithdrawal?.toFixed(8) || '0.00000000'}
                </Text>
                <View style={styles.treasuryMeta}>
                  <Text style={styles.treasuryEth}>Total Assets Withdrawn</Text>
                  <Text style={styles.treasuryChange}>ACTIVE</Text>
                </View>
              </Pressable>

              <AccountEarningsSection earnings={earnings} />
            </View>
          </ScrollView>

          <Menu visible={menuVisible} onClose={closeMenu} />

          <View style={styles.menuBtnContainer} pointerEvents="box-none">
            <Pressable
              style={styles.topIconBtn}
              onPress={toggleMenu}
              accessibilityLabel={menuVisible ? 'Close menu' : 'Open menu'}
              accessibilityRole="button"
              hitSlop={12}
            >
              <View pointerEvents="none">
                <LottieView
                  ref={lottieRef}
                  source={MENU_LOTTIE}
                  style={styles.menuLottie}
                  autoPlay={false}
                  loop={false}
                  onAnimationFinish={handleAnimationFinish}
                  colorFilters={[
                    { keypath: 'Upper', color: PROFILE_COLORS.gold },
                    { keypath: 'Center', color: PROFILE_COLORS.gold },
                    { keypath: 'Buttom', color: PROFILE_COLORS.gold },
                  ]}
                />
              </View>
            </Pressable>
          </View>
        </View>

        <LoadingScreen
          visible={loading}
          overlay
          message="Loading your profile…"
        />
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default AccountScreen;
