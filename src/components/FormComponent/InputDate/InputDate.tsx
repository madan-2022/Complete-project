import React, { Fragment, useMemo, useState } from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import DateTimePickerModal, {
  ReactNativeModalDateTimePickerProps,
} from 'react-native-modal-datetime-picker';
import InputLabel from '../InputLabel/InputLabel';
import { ColorConstants } from '../../../constants/ColorConstants';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import moment from 'moment';
// import Picture from '../../Picture';
import { ImageConstants } from '../../../constants/ImageConstants';

type InputDateProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
  disabled?: boolean;
  datePickerProps?: Omit<
    ReactNativeModalDateTimePickerProps,
    'onConfirm' | 'onCancel'
  >;
};

function InputDate(props: InputDateProps) {
  const {
    formState,
    field,
    textInputProps,
    label,
    left,
    right,
    datePickerProps,
    disabled,
  } = props;

  const errorMessage = formState.errors?.[field.name]?.message;
  const [focus, setFocus] = useState(false);
  
  const theme = useSelector((state: RootState) => state.theme.theme);

  const borderColor = errorMessage
    ? 'red'
    : focus
      ? theme?.colors.placeholderText
      : ColorConstants.placeholderText;
  const labelColor = errorMessage
    ? 'red'
    : focus
      ? theme?.colors.primaryColor
      : theme?.colors.primaryColor;
  const textColor = disabled ? theme?.colors?.lightGray : errorMessage ? 'red' : theme?.colors.primaryColor;
  const borderWidth = focus || errorMessage ? 1.5 : 1;
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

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
        },
      }),
    [textColor],
  );

  const formatDate = (dateString: string) => {
    // const date = new Date(dateString);
    // return date.toLocaleDateString('en-US', {
    //   year: 'numeric',
    //   month: 'long',
    //   day: 'numeric',
    // });
    return moment(dateString).format('DD/MM/YYYY');
  };

  return (
    <Fragment>
      <InputLabel
        disabled={disabled}
        label={label}
        focus={focus || errorMessage || field.value}
        labelColor={labelColor}
      />

      <Pressable
        disabled={disabled}
        onPress={() => {
          setDatePickerVisibility(true);
          setFocus(true);
        }}>
        <View pointerEvents={disabled ? 'none' : 'auto'}>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: theme?.colors?.ChildBackground,
              borderWidth: borderWidth,
              borderColor: borderColor,
              height: 56,
              borderRadius: DimensionConstants?.six,
              overflow: 'hidden',
            }}>
            {left}
            <View
              style={{ flex: 1, paddingVertical: 8, justifyContent: 'center' }}>
              <TextInput
                {...textInputProps}
                ref={field.ref}
                value={field.value ? formatDate(field.value) : ''}
                onFocus={() => {
                  Keyboard.dismiss();
                  setDatePickerVisibility(true);
                  setFocus(true);
                }}
                placeholderTextColor={theme?.colors?.placeholderText}
                style={[styles.textInputStyle, textInputProps?.style]}
              />
            </View>
            {right}
          </View>
        </View>
      </Pressable>

      {/* {errorMessage && (
        <Text
          style={{
            fontSize: 12,
            marginHorizontal: 30,
            color: borderColor,
          }}>
          {errorMessage}
        </Text>
      )} */}
      {errorMessage && (
        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
          {/* <Picture
            source={ImageConstants.errorValid}
            height={DimensionConstants.eighteen}
            width={DimensionConstants.eighteen}
          /> */}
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

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        date={field.value ? new Date(field.value) : undefined}
        onConfirm={date => {
          setDatePickerVisibility(false);
          if (datePickerProps?.maximumDate) {
            if (datePickerProps.maximumDate.getTime() < date.getTime()) {
              field.onChange(datePickerProps.maximumDate.toISOString());
            } else {
              field.onChange(date.toISOString());
            }
          } else {
            field.onChange(date.toISOString());
          }
          setFocus(false);
        }}
        onCancel={() => {
          setDatePickerVisibility(false);
          setFocus(false);
        }}
        {...datePickerProps}
      />
    </Fragment>
  );
}

export default InputDate;
