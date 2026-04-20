import React from 'react';
import { Pressable, Text, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Shimmer from '../common/Shimmer';
import { styles, WALLET_TOKENS } from './styles';

type Props = {
  onPress?: () => void;
  disabled?: boolean;
};

const WithdrawButton: React.FC<Props> = ({ onPress, disabled = false }) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel="Withdraw"
    >
      {({ pressed }) => (
        <Shimmer style={styles.lockedBtnShadowWrap}>
          <View
            style={[
              styles.lockedBtn,
              (pressed || disabled) && styles.lockedBtnPressed,
              disabled && styles.withdrawBtnDisabled,
            ]}
          >
            <MaterialCommunityIcons
              name="bank-transfer-out"
              size={20}
              color={disabled ? WALLET_TOKENS.muted : WALLET_TOKENS.onGold}
            />
            <Text
              style={[
                styles.lockedBtnLabel,
                disabled && styles.withdrawLabelDisabled,
              ]}
            >
              WITHDRAW
            </Text>
          </View>
        </Shimmer>
      )}
    </Pressable>
  );
};

export default WithdrawButton;
