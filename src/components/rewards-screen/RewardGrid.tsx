import React from 'react';
import { View } from 'react-native';
import { RewardItem } from '../../screens/rewards-screen/RewardScreenStyles';
import RewardCard from './RewardCard';
import { styles } from './styles';

type Props = {
  rewards: RewardItem[];
};

const RewardGrid = ({ rewards }: Props) => {
  return (
    <View style={styles.grid}>
      {rewards.map((item, index) => (
        <RewardCard key={item.day} item={item} centered={index === 6} />
      ))}
    </View>
  );
};

export default RewardGrid;