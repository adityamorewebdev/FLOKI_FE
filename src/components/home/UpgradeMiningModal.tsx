import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';

interface UpgradeMiningModalProps {
  visible: boolean;
  onClose: () => void;
  onMine?: () => void;
  actionLabel?: string;
}

const UpgradeMiningModal: React.FC<UpgradeMiningModalProps> = ({
  visible,
  onClose,
  onMine,
  actionLabel = 'Start Mining',
}) => {
  const miningPowerRef = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(miningPowerRef, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(miningPowerRef, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: false,
          }),
        ]),
      ).start();
    }
  }, [visible, miningPowerRef]);

  const waveOpacity = miningPowerRef.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.7, 0.3],
  });

  const waveScale = miningPowerRef.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.05],
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.modalCard} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderSpacer} />
            <Text style={styles.modalTitle}>Select Speed</Text>
            <Pressable style={styles.modalCloseBtn} onPress={onClose} hitSlop={8}>
              <Text style={styles.modalCloseTxt}>x</Text>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>
            Keep mining speed at the default rate.
          </Text>

          <View style={styles.speedPanel}>
            <Text style={styles.speedValue}>1x</Text>
            <Text style={styles.speedLabel}>Default</Text>
            <View style={styles.speedActivePill}>
              <Animated.View
                style={[
                  styles.speedActiveDot,
                  { opacity: waveOpacity, transform: [{ scale: waveScale }] },
                ]}
              />
              <Text style={styles.speedActivePillText}>ACTIVE</Text>
            </View>
          </View>

          <Pressable onPress={onMine ?? onClose}>
            <Shimmer style={styles.upgradeBtn} duration={1800}>
              <Text style={styles.upgradeBtnText}>{actionLabel}</Text>
            </Shimmer>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default UpgradeMiningModal;
