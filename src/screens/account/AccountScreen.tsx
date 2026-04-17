import React, { useRef, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StatusBar,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import ScreenBackground from '../../components/common/ScreenBackground';
import Menu from '../../components/account/Menu';
import { PROFILE_COLORS, styles } from './AccountStyles';

const MENU_LOTTIE = require('../../assets/animations/Menu - Open and close.lottie');
const MENU_OPEN_START_FRAME = 0;
const MENU_OPEN_END_FRAME = 60;
const MENU_CLOSE_START_FRAME = 85;
const MENU_CLOSE_END_FRAME = 136;

const AccountScreen: React.FC = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const lottieRef = useRef<LottieView>(null);

  const openMenu = () => {
    setMenuVisible(true);
    lottieRef.current?.play(MENU_OPEN_START_FRAME, MENU_OPEN_END_FRAME);
  };

  const closeMenu = () => {
    setMenuVisible(false);
    lottieRef.current?.play(MENU_CLOSE_START_FRAME, MENU_CLOSE_END_FRAME);
  };

  const toggleMenu = () => {
    if (menuVisible) {
      closeMenu();
      return;
    }
    openMenu();
  };

  return (
    <ScreenBackground variant="account">
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={PROFILE_COLORS.topbarBg} />

        <View style={styles.screenRoot}>
          {/* <ScrollView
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
                  <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
                  <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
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
 */}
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
