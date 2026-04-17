import React from 'react';
import {View, ViewStyle, StyleProp} from 'react-native';

type Props = {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  duration?: number;
};

const Shimmer: React.FC<Props> = ({children, style}) => {
  return <View style={style}>{children}</View>;
};

export default Shimmer;
