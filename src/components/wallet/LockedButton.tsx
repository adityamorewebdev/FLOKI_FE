import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Shimmer from '../common/Shimmer';
import { styles, WALLET_TOKENS } from './styles';

type Props = {
  label?: string;
  onPress?: () => void;
};

const LockedButton: React.FC<Props> = ({ label = 'Locked', onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {({ pressed }) => (
        <Shimmer style={styles.lockedBtnShadowWrap}>
          <View style={[styles.lockedBtn, pressed && styles.lockedBtnPressed]}>
            <View style={styles.premiumGoldButtonBase} pointerEvents="none" />
            <View style={styles.premiumGoldButtonHighlight} pointerEvents="none" />
            <MaterialCommunityIcons
              name="lock"
              size={20}
              color={WALLET_TOKENS.onGold}
            />
            <Text style={styles.lockedBtnLabel}>{label}</Text>
          </View>
        </Shimmer>
      )}
    </Pressable>
  );
};

export default LockedButton;
