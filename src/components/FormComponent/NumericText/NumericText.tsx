import React, { useMemo, useState } from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import {
  I18nManager,
  Image,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import InputLabel from '../InputLabel/InputLabel';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { ImageConstants } from '../../../constants/ImageConstants';

type InputTextProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
  isMandatoryField?: true;
  disabled?: boolean;
};

function NumericText(props: InputTextProps) {
  const {
    formState,
    field,
    textInputProps,
    label,
    left,
    right,
    isMandatoryField,
    disabled,
  } = props;
  const theme = useSelector((state: RootState) => state.theme.theme);
  const errorMessage = formState.errors?.[field.name]?.message;
  const [focus, setFocus] = useState(true);
  const borderColor = errorMessage
    ? 'red'
    : focus
      ? theme?.colors?.placeholderText
      : theme?.colors?.placeholderText;
  const labelColor =
    disabled === true
      ? 'gray' // Set label color to gray when disabled
      : errorMessage
        ? 'red'
        : focus
          ? theme?.colors.primaryColor
          : theme?.colors.primaryColor;
  const textColor = errorMessage ? 'red' : theme.colors.textColor;
  const borderWidth = focus || errorMessage ? 1 : 1;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        textInputStyle: {
          fontSize: 15,
          paddingHorizontal: 15,
          paddingBottom: Platform.OS === 'ios' ? 8.3 / 2 : 0,
          paddingVertical: Platform.OS === 'ios' ? 8.3 / 2 : 0,
          color: textColor,
          textAlignVertical: 'center',
          textAlign: I18nManager.isRTL ? 'right' : 'left',
        },
      }),
    [textColor],
  );

  // Function to format the number with commas and allow a decimal point
  const formatNumberWithCommas = (value: string) => {
    // Allow only numbers and a single decimal point
    let numericValue = value.replace(/[^0-9.]/g, ''); // Allow digits and one dot
    const parts = numericValue.split('.');

    // Remove leading zeros from the integer part
    let integerPart = parts[0].replace(/^0+(?=\d)/, ''); // Removes leading zeros but keeps "0" if it's alone

    // Format the integer part with commas
    integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    // Join the integer part with the decimal part (if exists)
    const formattedValue = parts.length > 1 ? `${integerPart}.${parts[1]}` : integerPart;

    return formattedValue;
  };

  return (
    <View>
      <InputLabel
        label={label}
        focus={focus || errorMessage || field.value}
        labelColor={labelColor}
        isMandatoryField={isMandatoryField}
        disabled={disabled}
      />
      <View
        style={{
          flexDirection: 'row',
          borderWidth: borderWidth,
          borderColor: borderColor,
          borderRadius: DimensionConstants.six,
          minHeight: 56,
          backgroundColor: theme.colors.onBoardingBackground,
          overflow: 'hidden',
        }}>
        {left}
        <View
          style={{
            paddingVertical: 8,
            flex: 1,
            justifyContent: 'center',
          }}>
          <TextInput
            {...textInputProps}
            ref={field.ref}
            value={field.value}
            onChangeText={text => {
              const formattedValue = formatNumberWithCommas(text);
              field.onChange(formattedValue); // Update the form field value
            }}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholderTextColor={theme.colors.placeholderText}
            style={[styles.textInputStyle, textInputProps?.style]}
            keyboardType="decimal-pad" // Use decimal-pad for numeric input with decimals
            inputMode="decimal" // Suggest numeric with decimal keyboard (if supported)
            testID="numeric-input" // For debugging and testing purposes
          />
        </View>
        {right}
      </View>
      {errorMessage && (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
            <Image
                  style={{height:DimensionConstants.eighteen,width:DimensionConstants.eighteen}}
                    source={ImageConstants.errorValid}
               
                  />
          <Text
            style={{
              left: DimensionConstants.nine,
              fontSize: 12,
              color: borderColor,
            }}>
            {errorMessage}
          </Text>
        </View>
      )}
    </View>
  );
}

export default NumericText;
