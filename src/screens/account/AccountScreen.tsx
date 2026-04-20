import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import ScreenBackground from '../../components/common/ScreenBackground';
import Shimmer from '../../components/common/Shimmer';
import Menu from '../../components/account/Menu';
import { PROFILE_COLORS, styles } from './AccountStyles';
import { AccountStats, fetchAccountStats } from '../../services/miningService';

const DEFAULT_AVATAR =
  'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F6ca6c04b-5186-44b1-b149-96084d349959?alt=media&token=09df017e-c0c3-45d4-b28e-0ec4a31d61fc';

const MENU_LOTTIE = require('../../assets/animations/Menu - Open and close.lottie');
const MENU_OPEN_START_FRAME = 0;
const MENU_OPEN_END_FRAME = 60;
const MENU_CLOSE_START_FRAME = 85;
const MENU_CLOSE_END_FRAME = 136;

type ActivityRowProps = {
  icon: string;
  variant: 'blue' | 'red';
  heading: string;
  time: string;
  value: string;
  positive: boolean;
  divider?: boolean;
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

const ActivityRow: React.FC<ActivityRowProps> = ({
  icon,
  variant,
  heading,
  time,
  value,
  positive,
  divider,
}) => (
  <Pressable style={[styles.activityRow, divider && styles.activityRowDivider]}>
    <View style={styles.activityLeft}>
      <View
        style={[
          styles.activityIcon,
          variant === 'blue' ? styles.activityIconBlue : styles.activityIconRed,
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={22}
          color={variant === 'blue' ? PROFILE_COLORS.cyanBright : PROFILE_COLORS.redSoft}
        />
      </View>
      <View style={styles.activityCopy}>
        <Text style={styles.activityHeading} numberOfLines={1}>
          {heading}
        </Text>
        <Text style={styles.activityTime}>{time}</Text>
      </View>
    </View>
    <Text
      style={[
        styles.activityValue,
        positive ? styles.activityValuePos : styles.activityValueNeg,
      ]}
    >
      {positive ? '+' : '-'}
      {value}
    </Text>
  </Pressable>
);

const AccountScreen: React.FC = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentUser, setCurrentUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [stats, setStats] = useState<AccountStats | null>(null);
  const [, setLoading] = useState(true);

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

      const accountStats = await fetchAccountStats();
      setStats(accountStats);
    } catch (error) {
      console.error('Failed to load account stats:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const userName = currentUser?.displayName || 'Floki User';
  const userPhoto = currentUser?.photoURL || DEFAULT_AVATAR;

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
                <View style={styles.heroFrameOuter} />
                <View style={styles.heroFrameInner} />
                <View style={styles.avatarShell}>
                  <Shimmer style={styles.avatarShimmerWrap}>
                    <View style={styles.avatarInner}>
                      <Image
                        style={styles.avatarImage}
                        source={{ uri: userPhoto }}
                        accessibilityLabel={`${userName} avatar`}
                      />
                    </View>
                  </Shimmer>
                </View>
                <Text style={styles.playerName}>{userName}</Text>
              </View>

              <Pressable style={styles.sectionCard}>
                <Text style={styles.sectionOverline}>TOTAL WITHDRAWAL</Text>
                <View style={styles.treasuryBadge}>
                  <MaterialCommunityIcons
                    name="diamond-stone"
                    size={20}
                    color={PROFILE_COLORS.gold}
                  />
                </View>
                <Text style={styles.treasuryValue} numberOfLines={1} adjustsFontSizeToFit>
                  {stats?.totalWithdrawal?.toFixed(8) || '0.00000000'}
                </Text>
                <View style={styles.treasuryMeta}>
                  <Text style={styles.treasuryEth}>Total Assets Withdrawn</Text>
                  <Text style={styles.treasuryChange}>ACTIVE</Text>
                </View>
              </Pressable>

              <Pressable style={styles.rigCard}>
                <View style={styles.rigAccent} />
                <View style={styles.rigRow}>
                  <View style={styles.rigIconWrap}>
                    <MaterialCommunityIcons
                      name="diamond-stone"
                      size={28}
                      color={PROFILE_COLORS.gold}
                    />
                  </View>
                  <View style={styles.rigText}>
                    <Text style={styles.rigTitle} numberOfLines={1}>
                      Mining Rig
                    </Text>
                    <Text style={styles.rigEfficiency} numberOfLines={1}>
                      Efficiency: {stats?.miningSpeed || '1 KH/s'}
                    </Text>
                  </View>
                  <View style={styles.rigLevel}>
                    <Text style={styles.rigLevelTop}>ESTIMATED</Text>
                    <MaterialCommunityIcons
                      name="lightning-bolt"
                      size={16}
                      color={PROFILE_COLORS.gold}
                    />
                  </View>
                </View>
                <Pressable style={styles.boostBtn} accessibilityRole="button">
                  <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
                  <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
                  <Text style={styles.boostBtnText}>ACTIVE</Text>
                </Pressable>
              </Pressable>

              <View style={styles.activitySection}>
                <Text style={styles.activityTitle}>RECENT EXPLOITS</Text>
                <View style={styles.activityList}>
                  {stats?.recentExploits && stats.recentExploits.length > 0 ? (
                    stats.recentExploits.map((exploit, index) => (
                      <ActivityRow
                        key={exploit.id}
                        icon={exploit.type === 'mining' ? 'history' : 'receipt-text-outline'}
                        variant={exploit.type === 'mining' ? 'blue' : 'red'}
                        heading={exploit.heading}
                        time={formatTimeAgo(exploit.time)}
                        value={exploit.value.toFixed(4)}
                        positive={exploit.positive}
                        divider={index !== stats.recentExploits.length - 1}
                      />
                    ))
                  ) : (
                    <Text style={{ color: '#fff', textAlign: 'center', marginTop: 20 }}>
                      No recent transactions found.
                    </Text>
                  )}
                </View>
              </View>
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
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default AccountScreen;
