import React, { useState, useEffect } from 'react';
import {
  Text,
  TextInput,
  View,
  ViewStyle,
  Animated,
  TextStyle,
} from 'react-native';
import { Controller, Control, FieldValues, FieldPath } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { DimensionConstants } from '../../constants/DimensionConstants';
import { INPUT_BORDER } from '../../utils/utils';
import CustomText from '../CustomText';
import { styling } from '../styles'; 
import { RootState } from '../../redux/Store';

/* ───────── types ───────── */
export enum INPUT_TYPE {
  AMOUNT = 'AMOUNT',
  ACCOUNT_NO = 'ACCOUNT_NO',
  ID = 'ID',
  MOBILE = 'MOBILE',
  PASSWORD = 'PASSWORD',
}

interface CustomInputProps<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  valueType?: string;
  maxLength?: number;
  isSlider?: boolean;
  customStyles?: ViewStyle;
  minValue?: number;
  maxValue?: number;
  isRightIcon?: React.ReactNode;
  customOnBlur?: () => void;
  borderStyle?: number;
  isLeftEnable?: boolean;
  isMandatory?: boolean;
  labelBG?: string;
  isSliderBG?: string;
  showBorder?: boolean;
  floatingLabel?: boolean;
}

/* ───────── component ───────── */
const CustomInputField = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = '',
  disabled = false,
  valueType = '',
  maxLength,
  isSlider = false,
  customStyles,
  maxValue,
  isRightIcon,
  customOnBlur,
  borderStyle,
  isLeftEnable = false,
  isMandatory = false,
  labelBG,
  isSliderBG,
  showBorder = true,
  floatingLabel = true,
}: CustomInputProps<T>) => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const styles = styling(theme);

  const [isFocused, setIsFocused] = useState(false);
  const labelAnim = useState(new Animated.Value(0))[0];

  /* ---------- helpers ---------- */
  const formatDisplay = (val: string, type = '') => {
    if (type === INPUT_TYPE.AMOUNT)
      return val.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    if (type === INPUT_TYPE.ACCOUNT_NO)
      return val.replace(/(.{4})/g, '$1 ').trim();
    return val;
  };

  const rawFromInput = (val: string, type = '') => {
    switch (type) {
      case INPUT_TYPE.AMOUNT:
        return val.replace(/\D/g, '');
      case INPUT_TYPE.ID:
      case INPUT_TYPE.MOBILE:
        return val.replace(/\D/g, '').slice(0, 10);
      case INPUT_TYPE.ACCOUNT_NO:
        return val.replace(/\s/g, '').slice(0, 22);
      default:
        return val;
    }
  };

  /* ---------- render ---------- */
  return (
    <View style={[styles.container, customStyles]}>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value }, fieldState }) => {
          /* figure out matching left padding for both label & input */
          const inputPaddingLeft = isRightIcon ? 10 : 20;
          const formattedValue = formatDisplay(String(value ?? ''), valueType);

          /* animate label whenever focus OR value */
          useEffect(() => {
            Animated.timing(labelAnim, {
              toValue: isFocused || !!value ? 1 : 0,
              duration: 200,
              useNativeDriver: false,
            }).start();
          }, [isFocused, value]);

          /* label style */
          const labelStyle: TextStyle = {
            position: 'absolute',
            left: inputPaddingLeft,
            backgroundColor: labelBG || theme.inputBorder,
            fontSize: labelAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [16, 14],
            }),
            top: labelAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 6],
            }),
            color: theme?.grayText,
            zIndex: 1,
          };

          /* change handler */
          const handleChange = (txt: string) => {
            let raw = rawFromInput(txt, valueType);
            if (valueType === INPUT_TYPE.AMOUNT) {
              const num = parseInt(raw || '0', 10);
              if (maxValue !== undefined && num > maxValue)
                raw = String(maxValue);
              onChange(parseInt(raw || '0', 10));
            } else {
              onChange(raw);
            }
          };

          return (
            <>
              {label && floatingLabel && (
                <Animated.Text style={labelStyle}>
                  {label}{' '}
                  {isMandatory && <Text style={{ color: 'red' }}>*</Text>}
                </Animated.Text>
              )}

              {/* field container */}
              <View
                style={[
                  { flexDirection: isLeftEnable ? 'row-reverse' : 'row' },
                  showBorder && {
                    borderColor: '#ccc',
                    borderWidth: 1,
                    borderRadius: 16,
                  },
                  borderStyle === INPUT_BORDER.SUCCESS && {
                    borderColor: '#07bc0c',
                    borderWidth: 1.5,
                  },
                  borderStyle === INPUT_BORDER.ERROR && {
                    borderColor: '#9f2e35',
                    borderWidth: 1.5,
                  },
                ]}
              >
                {isRightIcon && (
                  <View style={styles.rightIcon}>{isRightIcon}</View>
                )}

                <View
                  style={{
                    width: isSlider ? undefined : isRightIcon ? '87%' : '100%',
                    backgroundColor: isSliderBG || 'transparent',
                  }}
                >
                  <TextInput
                    style={[
                      isSlider ? null : styles.input,
                      fieldState.error && styles.error,
                      disabled && styles.disabled,
                      customStyles,
                      {
                        fontWeight: '500',
                        marginTop: isRightIcon ? 0 : 9,
                        paddingLeft: inputPaddingLeft,
                        height: isRightIcon ? 60 : 52,
                        backgroundColor: isSliderBG || 'transparent',
                        color: theme?.primaryTextColor,
                      },
                    ]}
                    value={formattedValue}
                    placeholder={!floatingLabel ? placeholder : ''}
                    editable={!disabled}
                    secureTextEntry={valueType === INPUT_TYPE.PASSWORD}
                    keyboardType={
                      valueType === INPUT_TYPE.PASSWORD ? 'default' : 'numeric'
                    }
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                      setIsFocused(false);
                      if (customOnBlur) customOnBlur();
                    }}
                    onChangeText={txt => {
                      if (maxLength && txt.length > maxLength) return;
                      handleChange(txt);
                    }}
                  />
                </View>
              </View>

              {!isSlider && fieldState.error?.message && (
                <CustomText
                  style={{ color: 'red', marginTop: DimensionConstants.five }}
                >
                  {fieldState.error.message}
                </CustomText>
              )}
            </>
          );
        }}
      />
    </View>
  );
};

export default CustomInputField;
