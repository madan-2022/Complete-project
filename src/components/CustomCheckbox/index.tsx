import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from 'react-native';
import {
  useController,
  Control,
  FieldValues,
  RegisterOptions,
} from 'react-hook-form';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
// import RightIcon from '../../assets/icons/RightIcon';
import { ColorConstants } from '../../constants/ColorConstants';
import { CheckboxCss } from './css/CheckboxCss';
import RightIcon from '../../assets/icons/RightIcon';
import CustomText from '../CustomText';

interface CustomCheckboxProps<T extends FieldValues> {
  name: string;
  control: Control<T>;
  // label?: string;
  label?: React.ReactNode;
  rules?: RegisterOptions;
  style?: StyleProp<ViewStyle>;
}

const CustomCheckbox = <T extends FieldValues>({
  name,
  control,
  label,
  rules,
  style,
}: CustomCheckboxProps<T>) => {
  const theme = useSelector((state: RootState) => state.theme.theme);

  const {
    field: { value = false, onChange },
  } = useController({
    name,
    control,
    rules,
    defaultValue: false,
  });

  return (
    <TouchableOpacity
      style={styles.wrapper}
      activeOpacity={0.8}
      onPress={() => onChange(!value)}
    >
      <View
        style={[
          CheckboxCss.checkbox,
          style,
          {
            borderColor: '#F1A100',
            backgroundColor: value ? '#F1A100' : theme?.colors?.white,
          },
        ]}
      >
        {value && <RightIcon color={ColorConstants.white} />}
      </View>
      {label && (
        <CustomText h12 h12Style={styles.label} color={theme?.termText}>
          {label}
        </CustomText>
      )}
    </TouchableOpacity>
  );
};

export default CustomCheckbox;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    width: '90%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  label: {
    marginLeft: 8,
    // fontSize: 14,
    flexWrap: 'wrap',
  },
});
