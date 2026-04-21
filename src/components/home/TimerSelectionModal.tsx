import React, { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { styles } from './HomeStyles';
import Shimmer from '../common/Shimmer';

export type MiningTimerOption = {
  label: string;
  durationSeconds: number;
};

type Props = {
  visible: boolean;
  onClose: () => void;
  onNext: (option: MiningTimerOption) => void;
};

export const MINING_TIMER_OPTIONS: MiningTimerOption[] = [
  { label: '1 Minute', durationSeconds: 60 },
  { label: '1 Hour', durationSeconds: 3600 },
  { label: '2 Hours', durationSeconds: 7200 },
  { label: '5 Hours', durationSeconds: 18000 },
];

const TimerSelectionModal: React.FC<Props> = ({ visible, onClose, onNext }) => {
  const [selected, setSelected] = useState(MINING_TIMER_OPTIONS[0]);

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
            <Text style={styles.modalTitle}>Select Timer</Text>
            <Pressable style={styles.modalCloseBtn} onPress={onClose} hitSlop={8}>
              <Text style={styles.modalCloseTxt}>x</Text>
            </Pressable>
          </View>

          <Text style={styles.modalSubtitle}>Choose how long this mining run should stay active.</Text>

          <View style={styles.timerOptionGrid}>
            {MINING_TIMER_OPTIONS.map((option) => (
              <Pressable
                key={option.durationSeconds}
                onPress={() => setSelected(option)}
                style={[
                  styles.timerOption,
                  selected.durationSeconds === option.durationSeconds && styles.timerOptionSelected,
                ]}
              >
                <Text style={styles.timerOptionText}>{option.label}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable onPress={() => onNext(selected)}>
            <Shimmer style={styles.upgradeBtn} duration={1800}>
              <Text style={styles.upgradeBtnText}>NEXT</Text>
            </Shimmer>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default TimerSelectionModal;
