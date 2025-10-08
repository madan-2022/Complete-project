import React, {useMemo, useState} from 'react';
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
import {DimensionConstants} from '../../../constants/DimensionConstants';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {ImageConstants} from '../../../constants/ImageConstants';

type InputTextProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
  isMandatoryField?: true;
  disabled?: boolean;
  maxLength?: number;
  filldDisabled?: boolean;
};

function ArabicText(props: InputTextProps) {
  const {
    formState,
    field,
    textInputProps,
    label,
    left,
    right,
    isMandatoryField,
    disabled,
    maxLength,
    filldDisabled,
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
          // ...theme.fonts.medium,
        },
      }),
    // [textColor, theme.fonts.medium],
    [textColor],
  );

  const [inputText, setInputText] = useState('');

  // Function to convert to Arabic Unicode characters
  const convertToArabic = text => {
    // Here we assume text will be shown in Arabic font if available, alternatively, you can integrate an API
    return text
      .split('')
      .map(char => String.fromCharCode(0x0600 + (char.charCodeAt(0) % 100)))
      .join('');
  };

  const handleTextChange = text => {
    const arabicText = convertToArabic(text);
    setInputText(arabicText);
  };

  return (
    <View>
      <InputLabel
        label={label}
        focus={focus || errorMessage || field.value}
        labelColor={labelColor}
        isMandatoryField={isMandatoryField}
        disabled={disabled}
        filldDisabled={filldDisabled}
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
            onChangeText={handleTextChange}
            value={inputText}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholderTextColor={theme.colors.placeholderText}
            style={[styles.textInputStyle, textInputProps?.style]}
            maxLength={maxLength}
          />
        </View>
        {right}
      </View>
      {errorMessage && (
        <View
          style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
          <Image
                style={{height:DimensionConstants.eighteen,width:DimensionConstants.eighteen}}
                  source={ImageConstants.errorValid}
             
                />
          <Text
            style={{
              // marginHorizontal: 15,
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

export default ArabicText;
