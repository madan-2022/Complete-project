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
import {ImageConstants} from '../../../constants/ImageConstants';
import SnackbarHandler from '../../SnackbarHandler/SnackbarHandler';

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
  valid?: boolean;
};

function InputText(props: InputTextProps) {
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
    valid
  } = props;
  const theme = useSelector((state: RootState) => state.theme.theme);
  const errorMessage = formState.errors?.[field.name]?.message;
  const [focus, setFocus] = useState(true);
  const borderColor = errorMessage
    ? 'red'
    : focus
      ? "lightgray"
      : theme?.grayBorder;
  const labelColor =
    disabled === true
      ? 'gray' // Set label color to gray when disabled
      : errorMessage
        ? 'red'
        : focus
          ? theme?.colors?.primaryColor
          : theme?.colors?.primaryColor;
  const textColor = errorMessage ? 'red' : disabled ? theme?.colors?.lightGray : theme?.colors?.textColor;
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

  const handleChange = (text: string) => {
    if(valid){
      if (text.trim() === '') {
        field.onChange(text);
        return;
      }
      
      const number = parseInt(text, 10);
    
      // Ensure the number is between 0 and 20, and it doesn't cut off valid single digits
      if (!isNaN(number) && number >= 0 && number <= 20) {
        field.onChange(text);
      } else {
        // Show an error message if the value is outside the range 0 to 20
        SnackbarHandler?.errorToast("Value must be between 0 to 20");
      }
    }else{
      field.onChange(text)
    }
    // If the text is empty or just spaces, prevent updates
   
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
          borderRadius: DimensionConstants.sixteen,
          minHeight: 56,
          backgroundColor: theme?.colors?.onBoardingBackground,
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
            onChangeText={(text)=>handleChange(text)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholderTextColor={theme?.colors?.placeholderText}
            style={[styles.textInputStyle, textInputProps?.style]}
            maxLength={maxLength}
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

export default InputText;
