import React from 'react';
import { Controller, Control, FieldValues, FieldPath } from 'react-hook-form';
import { Text, TextInput, View, ViewStyle } from 'react-native';
import { useSelector } from 'react-redux';
import { styling } from './styles';
import CustomDotLoader from '../CustomAppLoader/CustomDotLoader';
import { INPUT_BORDER } from '../utils/utils';
import CustomText from './CustomText';
import { RootState } from '../redux/Store';
import { DimensionConstants } from '../constants/DimensionConstants';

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
  isRightIcon?: any;
  customOnBlur?: () => void;
  borderStyle?: number;
  progressBar?: boolean;
  isLeftEnable?: boolean;
  isMandatory?: boolean;
  labelBG?: string;
  height?: number;
  isSliderBG?: string;
  isErrorEnable?: boolean;
  show?: boolean;
}

const CustomInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = '',
  disabled = false,
  valueType = '',
  maxLength,
  isSlider = false,
  customStyles,
  minValue,
  maxValue,
  isRightIcon,
  customOnBlur,
  borderStyle,
  progressBar,
  isLeftEnable = false,
  isMandatory = false,
  labelBG,
  isSliderBG,
  height,
  show,
  isErrorEnable = false,
}: CustomInputProps<T>) => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const styles = styling(theme?.colors);

  const returnFormatted = (value: string, type = '') => {
    switch (type) {
      case INPUT_TYPE.AMOUNT:
        return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      case INPUT_TYPE.ACCOUNT_NO:
        return value.replace(/(.{4})/g, '$1 ').trim();
      default:
        return value;
    }
  };

  const returnInputChange = (value: string, type = '') => {
    switch (type) {
      case INPUT_TYPE.AMOUNT:
        return value.replace(/\D/g, '');
      case INPUT_TYPE.ID:
      case INPUT_TYPE.MOBILE:
        return value.replace(/\D/g, '').slice(0, 10);
      case INPUT_TYPE.ACCOUNT_NO:
        return value.replace(/\s/g, '').slice(0, 22);
      default:
        return value;
    }
  };

  const handleInputChange = (value: string, type = '') => {
    let rawValue = returnInputChange(value, type);
    if (type === INPUT_TYPE.AMOUNT) {
      const numericValue = parseInt(rawValue.length !== 0 ? rawValue : '0', 10);

      if (maxValue !== undefined && numericValue > maxValue) {
        rawValue = String(maxValue);
      }

      // if (minValue !== undefined && numericValue < minValue) {
      //   rawValue = String(minValue);
      // }

      return rawValue;
    }
    return rawValue;
  };

  return (
    <View style={[styles.container, customStyles]}>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value }, fieldState }) => {
          const formattedValue = returnFormatted(value, valueType);

          const handleChange = (text: string) => {
            const rawValue = handleInputChange(text, valueType);

            if (valueType === INPUT_TYPE.AMOUNT) {
              onChange(parseInt(rawValue.length !== 0 ? rawValue : '0'));
            } else {
              onChange(rawValue);
            }
          };

          return (
            <>
              {value?.length <= 0 && (
                <Text
                  style={[
                    styles.label,
                    {
                      top: value?.length > 0 ? 6 : 19,
                      backgroundColor: labelBG
                        ? labelBG
                        : theme?.colors?.inputBorder,
                    },
                  ]}
                >
                  {label}{' '}
                  {isMandatory && <Text style={{ color: 'red' }}>*</Text>}
                </Text>
              )}
              <View
                style={[
                  {
                    flexDirection: isLeftEnable ? 'row-reverse' : 'row',
                    backgroundColor:disabled?'lightgray': '',
                  },
                  !isSlider && {
                    borderColor: '#ccc',
                    borderWidth: 1,
                    borderRadius: 20,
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
                    width: isSlider ? null : isRightIcon ? '87%' : '100%',
                    backgroundColor: isSliderBG ? isSliderBG : '',
                  }}
                >
                  <TextInput
                    style={[
                      isSlider ? null : styles.input,
                      fieldState.error ? styles.error : null,
                      disabled ? styles.disabled : null,
                      customStyles,
                      {
                        marginTop: isRightIcon ? 0 : 6,
                        paddingLeft: isRightIcon ? 10 : 20,
                        height: height ? height : isRightIcon ? 50 : 47,
                        backgroundColor: isSliderBG
                          ? isSliderBG
                          : 'transparent',
                        color: isSliderBG ? theme?.black : theme?.black,
                      },
                    ]}
                    value={formattedValue}
                    placeholder={placeholder}
                    placeholderTextColor={theme?.grayText}
                    editable={!disabled}
                    secureTextEntry={valueType === INPUT_TYPE.PASSWORD}
                    keyboardType={
                      valueType === 'TEXT' || valueType === INPUT_TYPE.PASSWORD
                        ? 'default'
                        : 'numeric'
                    }
                    onBlur={() => {
                      if (customOnBlur) {
                        customOnBlur();
                      }
                    }}
                    onChangeText={text => {
                      if (maxLength && text.length > maxLength) {
                        return;
                      }
                      handleChange(text);
                    }}
                  />
                </View>
              </View>
              {show ? (
                <></>
              ) : (
                <>
                  {fieldState?.error?.message && (
                    <CustomText
                      style={{
                        color: 'red',
                        marginTop: DimensionConstants?.five,
                        marginLeft: DimensionConstants?.five,
                      }}
                    >
                      {fieldState.error?.message}
                    </CustomText>
                  )}
                </>
              )}
            </>
          );
        }}
      />
    </View>
  );
};

export default CustomInput;
