import React from 'react';
import { View, Text, Image } from 'react-native';
import { RewardItem } from '../../screens/rewards-screen/RewardScreenStyles';
import { styles } from './styles';

// type Props = {
//   item: RewardItem;
//   centered?: boolean;
// };

// const RewardCard = ({ item, centered }: Props) => {
//   const showLock = item.day !== 'Day 1';

//   return (
//     <View style={[styles.cardSlot, centered && styles.cardSlotCentered]}>
//       <View style={[styles.cardOuter, item.active && styles.cardOuterActive]}>
//         <View style={styles.cardInner}>
//           <View style={styles.cardHeader}>
//             <Text style={styles.cardDayText}>{item.day}</Text>
//           </View>
//           <View style={styles.cardDivider} />

//           <View style={styles.cardBody}>
//             <Image
//               source={require('../../assets/images/coin-stack.png')}
//               style={[styles.cardCoinStack, showLock && styles.cardCoinStackLocked]}
//               resizeMode="contain"
//             />
//             {showLock && (
//               <View style={styles.lockIcon}>
//                 <View style={styles.lockShackle} />
//                 <View style={styles.lockBody}>
//                   <View style={styles.lockHole} />
//                 </View>
//               </View>
//             )}
//           </View>

//           <Text style={showLock ? styles.cardAmountLocked : styles.cardAmount}>
//             {item.amount}
//           </Text>
//         </View>

//         <View style={styles.cardCornerTL} />
//         <View style={styles.cardCornerTR} />
//         <View style={styles.cardCornerBL} />
//         <View style={styles.cardCornerBR} />
//       </View>
//     </View>
//   );
// };

export default RewardCard;
