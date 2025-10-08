import React, { Fragment, useMemo, useState } from 'react';
import {
  Control,
  Controller,
  FieldValues,
  useFormState,
} from 'react-hook-form';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  Keyboard,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import globalStyle from '../../globalStyle';
import CustomInput from '../../customInput';
import CustomText from '../../CustomText';
import CalendarIcon from '../../../assets/icons/CalendarIcon';
import { t } from 'i18next';

type InputDateProps = {
  name: string;
  control: Control<FieldValues>;
  label?: string;
  textInputProps?: TextInputProps;
  disabled?: boolean;
  error?: string;
  datePickerProps?: Omit<
    React.ComponentProps<typeof DateTimePickerModal>,
    'onConfirm' | 'onCancel' | 'isVisible'
  >;
  displayValue?: string; // Added
  onPress?: () => void; // ADDED
  isVisible?: boolean; // ADDED
  setIsVisible?: (visible: boolean) => void; //ADDED
  disableIcon?: boolean;
};

const CustomDatePicker = ({
  name,
  control,
  label,
  textInputProps,
  error,
  disabled,
  datePickerProps,
  displayValue, // ADDED
  onPress, // ADDED
  isVisible, // ADDED
  setIsVisible, //ADDED
  disableIcon= true
}: InputDateProps) => {
  const [focus, setFocus] = useState(false);

  const { errors } = useFormState({ control });
  const errorMessage = errors[name]?.message as string | undefined;

  const textColor = disabled ? '#aaa' : '#000';

  const styles = useMemo(
    () =>
      StyleSheet.create({
        input: {
          fontSize: 15,
          padding: 12,
          color: textColor,
        },
        container: {
          borderWidth: 1,
          borderColor: errorMessage ? 'red' : '#ccc',
          borderRadius: 16,
          marginTop: 10,
          height: 50,
          backgroundColor: disabled ? '#f0f0f0' : '#fff',
        },
        errorText: {
          marginTop: 4,
          color: 'red',
          fontSize: 12,
        },
      }),
    [errorMessage, disabled],
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Fragment>
          <Pressable
            onPress={() => {
              if (!disabled) {
                if (onPress) {
                  onPress(); //  ADDED
                } else {
                  setIsVisible?.(true); // ADDED
                }
                setFocus(true);
              }
            }}
            style={styles.container}
          >
            <View style={globalStyle.row}>
              {
                !disableIcon && <View style={globalStyle.sideText}>
                {/* <Text>hiii</Text> */}
                <CalendarIcon />
              </View>
              }
              
              <TextInput
                {...textInputProps}
                ref={field.ref}
                placeholder={t('create-account.DateofBirth')}
                editable={false}
                value={
                  displayValue !== undefined
                    ? displayValue
                    : field.value
                    ? moment(field.value).format('DD/MM/YYYY')
                    : ''
                }
                style={[styles.input, textInputProps?.style]}
                onFocus={() => {
                  Keyboard.dismiss();
                  if (!disabled) {
                    if (onPress) {
                      onPress();
                    } else {
                      setIsVisible?.(true);
                    }
                    setFocus(true);
                  }
                }}
              />
            </View>
          </Pressable>

          {error && <Text style={styles.errorText}>{errorMessage}</Text>}

          <DateTimePickerModal
            isVisible={!!isVisible} // ADDED
            mode="date"
            date={field.value ? new Date(field.value) : new Date()}
            onConfirm={date => {
              // setDatePickerVisibility(false);
              setIsVisible?.(false);
              field.onChange(date.toISOString());
              setFocus(false);
            }}
            onCancel={() => {
              // setDatePickerVisibility(false);
              setIsVisible?.(false);
              setFocus(false);
            }}
            {...datePickerProps}
          />
        </Fragment>
      )}
    />
  );
};

export default CustomDatePicker;
