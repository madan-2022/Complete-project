import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Controller, Control, FieldValues, FieldPath } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { styling } from './styles';

import CustomText from './CustomText';
import { RootState } from '../redux/Store';
import { DimensionConstants } from '../constants/DimensionConstants';
import PasswordIcon from '../assets/icons/PasswordIcon';
import CloseIcon from '../assets/icons/CloseIcon';
import HidePasswordIcon from '../assets/icons/HidePasswordIcon';

interface PasswordInputProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  maxLength?: number;
  isMandatory?: boolean;
  labelBG?: string;
  style?: ViewStyle;
}

const customPassword = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = '',
  disabled = false,
  maxLength = 16,
  isMandatory = false,
  labelBG,
  style,
}: PasswordInputProps<T>) => {
  const [isVisible, setIsVisible] = useState(true);
  const theme = useSelector((state: RootState) => state.theme.theme);
  const styles = styling(theme?.colors);

  return (
    <View style={[styles.container, style]}>
      <Controller
        name={name}
        control={control}
        render={({ field: { value, onChange }, fieldState }) => (
          <>
            {value?.length <= 0 && (
              <CustomText
                style={[
                  styles.label,
                  {
                    top: value?.length > 0 ? 4 : 18,
                    backgroundColor: labelBG
                      ? labelBG
                      : theme?.colors?.inputBorder,
                  
                  },
                ]}
              >
                {label}
                {isMandatory && <Text style={{ color: 'red' }}> *</Text>}
              </CustomText>
            )}

            <View
              style={[
                {
                  flexDirection: 'row',
                  borderColor: '#ccc',
                  borderWidth: 1,
                  borderRadius: 18,
                },
              ]}
            >
              <View style={{ width: '87%' }}>
                <TextInput
                  value={value}
onChangeText={(text) => {
  const noSpaces = text.replace(/\s/g, ""); // removes all spaces
  onChange(noSpaces);
}}
                  placeholder={placeholder}
                  editable={!disabled}
                  secureTextEntry={isVisible}
                  maxLength={maxLength}
                  style={[
                    styles.input,
                    fieldState.error && styles.error,
                    disabled && styles.disabled,
                    {
                      marginLeft: 10,
                      paddingLeft: 10,
                      height: 45,
                      marginTop: 8,
                      backgroundColor: 'transparent',
                      color: theme?.black,
                    },
                  ]}
                />
              </View>

              <TouchableOpacity
                onPress={() => setIsVisible(prev => !prev)}
                style={{ position: 'absolute', top: 20, right: 20 }}
              >
                {isVisible ? <PasswordIcon /> : <HidePasswordIcon />}
              </TouchableOpacity>
            </View>

            {fieldState.error?.message && (
              <CustomText
                style={{
                  color: 'red',
                  marginTop: DimensionConstants.five,
                  marginLeft: DimensionConstants?.five,
                }}
              >
                {fieldState.error.message}
              </CustomText>
            )}
          </>
        )}
      />
    </View>
  );
};

export default customPassword;
