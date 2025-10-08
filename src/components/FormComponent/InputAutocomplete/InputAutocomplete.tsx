import React, {useMemo, useState} from 'react';
import {
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import Autocomplete from '../Autocomplete/Autocomplete';
import InputLabel from '../InputLabel/InputLabel';
import {SELECT_OPTIONS} from '../Types/Types';
import {ColorConstants} from '../../../constants/ColorConstants';
import DownArrowIcon from '../../../assets/icons/DownArrowIcon';
import {DimensionConstants} from '../../../constants/DimensionConstants';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

type InputAutocompleteProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  textInputProps?: TextInputProps;
  left?: any;
  right?: any;
  options: SELECT_OPTIONS;
};

function InputAutocomplete(props: InputAutocompleteProps) {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const {formState, field, textInputProps, label, left, right, options} = props;
  const errorMessage = formState.errors?.[field.name]?.message;
  const borderColor = errorMessage ? 'red' : ColorConstants.placeholderText;
  const labelColor = errorMessage ? 'red' : ColorConstants.placeholderText;
  const textColor = errorMessage ? 'red' : ColorConstants.primaryColor;
  const borderWidth = errorMessage ? 2 : 1;
  const [visible, setVisible] = useState(false);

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
        focus={errorMessage || field.value}
        labelColor={labelColor}
      />
      <Pressable
        onPress={() => {
          setVisible(true);
        }}>
        <View pointerEvents={'none'}>
          <View
            style={{
              flexDirection: 'row',
              borderWidth: borderWidth,
              borderColor: borderColor,
              borderRadius: 12,
              minHeight: 56,
              // backgroundColor: ColorConstants.white,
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
                ref={field.ref}
                {...textInputProps}
                value={
                  options.find(({value}) => `${value}` === `${field.value}`)
                    ?.label
                }
                placeholderTextColor={ColorConstants.primaryColor}
                style={[styles.textInputStyle, textInputProps?.style,{color: theme?.colors?.textColor}]}
              />
            </View>
            {
              <View
              >
                <DownArrowIcon
                  color={
                    // disabled
                    //   ? theme?.colors?.gray
                    // :
                    theme?.colors?.titleTextColor
                  }
                />
              </View>
            }
          </View>
        </View>
      </Pressable>
      <Autocomplete
        visible={visible}
        setVisible={setVisible}
        options={options}
        label={label}
        placeholder={textInputProps?.placeholder}
        field={field}
      />
      {errorMessage && (
        <Text
          style={{
            marginTop: 5,
            marginHorizontal: 15,
            fontSize: 12,
            color: borderColor,
          }}>
          {errorMessage}
        </Text>
      )}
    </View>
  );
}

export default InputAutocomplete;
