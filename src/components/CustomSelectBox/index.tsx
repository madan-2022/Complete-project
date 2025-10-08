import React from 'react';
import {View, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {ColorConstants} from '../../constants/ColorConstants';
import RightIcon from '../../assets/icons/RightIcon';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';
import {CheckboxCss} from '../CustomCheckbox/css/CheckboxCss';
import {DimensionConstants} from '../../constants/DimensionConstants';
import {globleStyle} from '../../utils/globleStyle';

interface CustomCheckBoxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  styles?: any;
}

const CustomSelectBox: React.FC<CustomCheckBoxProps> = ({
  checked = false,
  onChange,
}) => {
  const handlePress = () => {
    if (onChange) {
      onChange(!checked);
    }
  };

  const theme = useSelector((state: RootState) => state.theme.theme);
  const styles = CustomSelectStyle(theme?.colors);
  return (
    <TouchableOpacity style={[styles?.checkBocContainer]} onPress={handlePress}>
      {checked && (
        <View
          style={{
            width: DimensionConstants.thirteen,
            height: DimensionConstants.thirteen,
            borderRadius: DimensionConstants.ten,
            backgroundColor: theme?.colors?.headerColor,
          }}></View>
      )}
    </TouchableOpacity>
  );
};

export default CustomSelectBox;

const CustomSelectStyle = (theme: any) => {
  return StyleSheet.create({
    checkBocContainer: {
      ...globleStyle?.centralContainer,
      borderColor: theme?.headerColor,
      borderRadius: 20,
      width: DimensionConstants.twentyOne,
      height: DimensionConstants.twentyOne,
      borderWidth: DimensionConstants.one,
    },
  });
};
