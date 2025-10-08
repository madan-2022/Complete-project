import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { ColorConstants } from '../../constants/ColorConstants'; // Adjust import based on your file structure
import { DimensionConstants } from '../../constants/DimensionConstants';
import { RadioBtnCss } from './css/RadioBtnCss';

interface CustomRadioButtonProps {
  selected?: boolean;
  onChange?: (selected: boolean) => void;
}

const CustomRadioButton: React.FC<CustomRadioButtonProps> = ({ selected = false, onChange }) => {
  const handlePress = () => {
    if (onChange) {
      onChange(!selected);
    }
  };

  return (
    <TouchableOpacity
      style={RadioBtnCss.outerCircle}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      {selected && <View style={RadioBtnCss.innerCircle} />}
    </TouchableOpacity>
  );
};

export default CustomRadioButton;
