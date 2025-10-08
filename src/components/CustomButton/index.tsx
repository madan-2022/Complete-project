import React from 'react';
import {
  TouchableOpacity,
  Text,
  GestureResponderEvent,
  ViewStyle,
  Image,
} from 'react-native';
import styles from './css/CustomButtonCss';
import CustomText from '../CustomText';

type CustomButtonProps = {
  title?: React.ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  style?: ViewStyle;
  textColor?: string;
  icon?: any;
};

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  disabled = false,
  style,
  textColor,
  icon,
  tranparent,
}) => {
  return (
    <TouchableOpacity
      style={[styles.languageButton, style]}
      onPress={onPress}
      disabled={disabled}
    >
      <CustomText
        h15
        h15Style={{
          color: textColor ? textColor : disabled ? '#6B5121' : '#fff',
          // color: disabled ? '#6B5121' : '#fff',
          // fontSize: 16,
          fontWeight: '600',
          marginRight: 5,
        }}
      >
        {title}
      </CustomText>
      {icon && icon}
    </TouchableOpacity>
  );
};

export default CustomButton;
