import React from 'react';
import { View, ViewStyle } from 'react-native';

interface SpacingProps {
  height?: number; // Optional prop for height
  width?: number;  // Optional prop for width
}

const Spacing: React.FC<SpacingProps> = ({ height = 0, width = 0 }) => {
  const style: ViewStyle = {
    height,
    width, // Include width if specified
  };

  return <View style={style} />;
};

export default Spacing;
