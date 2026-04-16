import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal,
  Pressable,
  ScrollView,
  Animated,
  Dimensions,
} from 'react-native';
import { styles } from './UpgradeMiningModal.styles';
import Shimmer from '../common/Shimmer';

interface UpgradeMiningModalProps {
  visible: boolean;
  onClose: () => void;
}

const UpgradeMiningModal: React.FC<UpgradeMiningModalProps> = ({
  visible,
  onClose,
}) => {
  const miningPowerRef = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Start waving animation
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
        ])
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
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.leftSpace} />
              <Text style={styles.headerTitle}>Select Mining Power</Text>
              <Pressable style={styles.closeBtn} onPress={onClose}>
                <Text style={styles.closeBtnText}>✕</Text>
              </Pressable>
            </View>

            {/* Current Power Card */}
            <View style={styles.powerCard}>
              <Text style={styles.powerValue}>1 KH/s</Text>
              <Text style={styles.powerFree}>Free</Text>
              <View style={styles.activePill}>
                <Animated.View
                  style={[
                    styles.activeDot,
                    { opacity: waveOpacity, transform: [{ scale: waveScale }] },
                  ]}
                />
                <Text style={styles.activePillText}>ACTIVE</Text>
              </View>
            </View>

            {/* Mining Power Section */}
            <View style={styles.sectionWrap}>
              <View style={styles.sectionHead}>
                <Text style={styles.sectionTitle}>Mining Power</Text>
                <Text style={styles.sectionRate}>50 MH/s</Text>
              </View>

              {/* Slider */}
              <View style={styles.sliderRow}>
                <Pressable style={styles.sliderBtn}>
                  <Text style={styles.sliderBtnText}>‹</Text>
                </Pressable>
                <View style={styles.sliderTrack}>
                  <View style={styles.sliderThumb} />
                </View>
                <Pressable style={styles.sliderBtn}>
                  <Text style={styles.sliderBtnText}>›</Text>
                </Pressable>
              </View>

              {/* Plans Grid */}
              <View style={styles.plansGrid}>
                <Pressable style={styles.planCard}>
                  <Text style={styles.planPrice}>₹800</Text>
                  <Text style={styles.planTerm}>3 Months</Text>
                </Pressable>
                <Pressable style={styles.planCard}>
                  <Text style={styles.planPrice}>₹1,500</Text>
                  <Text style={styles.planTerm}>6 Months</Text>
                </Pressable>
                <Pressable style={styles.planCard}>
                  <Text style={styles.planPrice}>₹5,000</Text>
                  <Text style={styles.planTerm}>12 Months</Text>
                </Pressable>
              </View>

              {/* Start Button */}
              <Pressable>
                <Shimmer style={styles.startBtn} duration={1800}>
                  <Text style={styles.startBtnText}>Start Mining</Text>
                </Shimmer>
              </Pressable>
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default UpgradeMiningModal;
