import React, { useRef, useState } from 'react';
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
import ScreenBackground from '../../components/common/ScreenBackground';
import Menu from '../../components/account/Menu';
import { PROFILE_COLORS, styles } from './AccountStyles';

const AVATAR_URI =
  'https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F6ca6c04b-5186-44b1-b149-96084d349959?alt=media&token=09df017e-c0c3-45d4-b28e-0ec4a31d61fc';

type StatCardProps = {
  icon: string;
  iconColor: string;
  number: string;
  label?: string;
};

const StatCard: React.FC<StatCardProps> = ({ icon, iconColor, number, label }) => (
  <Pressable style={styles.statCard}>
    <MaterialCommunityIcons name={icon} size={22} color={iconColor} />
    <View style={styles.statCopy}>
      <Text style={styles.statNumber}>{number}</Text>
      {label ? <Text style={styles.statLabel}>{label}</Text> : null}
    </View>
  </Pressable>
);

type ActivityRowProps = {
  icon: string;
  variant: 'blue' | 'red';
  heading: string;
  time: string;
  value: string;
  positive: boolean;
  divider?: boolean;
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
      {value}
    </Text>
  </Pressable>
);

const MENU_LOTTIE = require('../../assets/animations/Menu - Open and close.lottie');

const AccountScreen: React.FC = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const menuLottieRef = useRef<LottieView>(null);

  const handleSettingsPress = () => {
    menuLottieRef.current?.play();
    setMenuVisible(true);
  };

  return (
    <ScreenBackground>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={PROFILE_COLORS.topbarBg} />

        <View style={styles.topbar}>
          <Pressable
            style={[styles.topIconBtn, { marginLeft: 'auto' }]}
            accessibilityLabel="Menu"
            hitSlop={12}
            onPress={handleSettingsPress}
          >
            <LottieView
              ref={menuLottieRef}
              source={MENU_LOTTIE}
              style={styles.menuLottie}
              loop={false}
              autoPlay={false}
              colorFilters={[
                { keypath: 'Upper', color: PROFILE_COLORS.gold },
                { keypath: 'Center', color: PROFILE_COLORS.gold },
                { keypath: 'Buttom', color: PROFILE_COLORS.gold },
              ]}
            />
          </Pressable>
        </View>

        <Menu visible={menuVisible} onClose={() => setMenuVisible(false)} />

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
                <View style={styles.avatarInner}>
                  <Image
                    style={styles.avatarImage}
                    source={{ uri: AVATAR_URI }}
                    accessibilityLabel="Aditya More avatar"
                  />
                </View>
              </View>
              <Text style={styles.playerName}>Aditya More</Text>
              <Text style={styles.playerRank}>ANCIENT MASTER</Text>
            </View>

            <View style={styles.statsRow}>
              <StatCard icon="trophy" iconColor={PROFILE_COLORS.gold} number="128" label="Wins" />
              <StatCard
                icon="sword-cross"
                iconColor={PROFILE_COLORS.cyanBright}
                number="452"
                label="Battles"
              />
              <StatCard icon="medal" iconColor={PROFILE_COLORS.gold} number="Lvl 42" />
            </View>

            <Pressable style={styles.sectionCard}>
              <Text style={styles.sectionOverline}>AVAILABLE TREASURY</Text>
              <View style={styles.treasuryBadge}>
                <MaterialCommunityIcons
                  name="diamond-stone"
                  size={20}
                  color={PROFILE_COLORS.gold}
                />
              </View>
              <Text style={styles.treasuryValue} numberOfLines={1} adjustsFontSizeToFit>
                336.75579892
              </Text>
              <View style={styles.treasuryMeta}>
                <Text style={styles.treasuryEth}>ETH Equivalent: 4.12 ETH</Text>
                <Text style={styles.treasuryChange}>+12.4%</Text>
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
                    Efficiency: 88.4 GH/s
                  </Text>
                </View>
                <View style={styles.rigLevel}>
                  <Text style={styles.rigLevelTop}>LEVEL 3</Text>
                  <MaterialCommunityIcons
                    name="lightning-bolt"
                    size={16}
                    color={PROFILE_COLORS.gold}
                  />
                </View>
              </View>
              <Pressable style={styles.boostBtn} accessibilityRole="button">
                <Text style={styles.boostBtnText}>BOOST</Text>
              </Pressable>
            </Pressable>

            <View style={styles.activitySection}>
              <Text style={styles.activityTitle}>RECENT EXPLOITS</Text>
              <View style={styles.activityList}>
                <ActivityRow
                  icon="history"
                  variant="blue"
                  heading="Block Minted #842"
                  time="2 hours ago"
                  value="+0.041 ETH"
                  positive
                />
                <ActivityRow
                  icon="receipt-text-outline"
                  variant="red"
                  heading="Gas Fee Paid"
                  time="5 hours ago"
                  value="-0.002 ETH"
                  positive={false}
                  divider
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ScreenBackground>
  );
};

export default AccountScreen;
