import React, { useMemo, useState } from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import {
  I18nManager,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import InputLabel from '../InputLabel/InputLabel';
import { ColorConstants } from '../../../constants/ColorConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import Picture from '../../Picture';
import { ImageConstants } from '../../../constants/ImageConstants';

type InputTextProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
};

function InputText(props: InputTextProps) {
  const { formState, field, textInputProps, label, left, right } = props;
  const theme = useSelector((state: RootState) => state.theme.theme);

  const errorMessage = formState.errors?.[field.name]?.message;
  const [focus, setFocus] = useState(true);
  const borderColor = errorMessage
    ? 'red'
    : focus
      ? ColorConstants.inputUnFocusBoder
      : ColorConstants.borderColor;
  const labelColor = errorMessage
    ? 'red'
    : focus
      ? ColorConstants.primaryColor
      : ColorConstants.primaryColor;
  const textColor = errorMessage ? 'red' : theme.colors.textColor;
  const borderWidth = focus || errorMessage ? 1.5 : 1;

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

  return (
    <View>
      <InputLabel
        label={label}
        focus={focus || errorMessage || field.value}
        labelColor={labelColor}
      />
      <View
        style={{
          flexDirection: 'row',
          borderWidth: borderWidth,
          borderColor: borderColor,
          borderRadius: DimensionConstants.nine,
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
            onChangeText={text => field.onChange(text)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            placeholderTextColor={theme.colors.placeholderText}
            style={[styles.textInputStyle, textInputProps?.style]}
          />
        </View>
        {right}
      </View>
      {errorMessage && (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
          <Picture
            source={ImageConstants.errorValid}
            height={DimensionConstants.eighteen}
            width={DimensionConstants.eighteen}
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
