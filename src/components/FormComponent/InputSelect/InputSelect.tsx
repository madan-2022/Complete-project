import React, { useMemo, useState } from 'react';
import {
  Image,
  Keyboard,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  ControllerRenderProps,
  FieldValues,
  UseFormStateReturn,
} from 'react-hook-form';
import { useSelector } from 'react-redux';
import InputLabel from '../InputLabel/InputLabel';
import { SELECT_OPTIONS } from '../Types/Types';
import { ColorConstants } from '../../../constants/ColorConstants';
import {
  DimensionConstants,
  width,
} from '../../../constants/DimensionConstants';
import { RootState } from '../../../redux/Store';
import CustomText from '../../CustomText';
import { ImageConstants } from '../../../constants/ImageConstants';
import DownArrowIcon from '../../../assets/icons/DownArrowIcon';

type InputSelectProps = {
  label?: string;
  field: ControllerRenderProps<FieldValues, string>;
  formState: UseFormStateReturn<FieldValues>;
  options: SELECT_OPTIONS;
  disabled?: boolean;
  isMandatoryField?: boolean;
  modallabel?: string;
  isErrorEnable?: boolean;
};

const InputSelect = ({
  label,
  field,
  formState,
  options,
  disabled,
  isMandatoryField,
  modallabel,
  isErrorEnable = false,
}: InputSelectProps) => {
  const errorMessage = formState.errors?.[field.name]?.message;
  const [visible, setVisible] = useState(false);
  const theme = useSelector((state: RootState) => state.theme.theme);

  const borderColor = errorMessage ? 'white' : 'white';
  const labelColor = errorMessage ? 'red' : theme?.colors?.primaryColor;
  const textColor = disabled
    ? theme?.colors?.textColor
    : theme?.colors?.textColor;
  const placeholderColor = disabled
    ? theme?.colors?.placeholderText
    : theme?.colors?.placeholderText;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        inputContainer: {
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: borderColor,
          borderRadius: DimensionConstants.six,
          height: 56,
          backgroundColor: disabled
            ? ColorConstants.transparent
            : theme?.colors?.ChildBackground,
          paddingHorizontal: 15,
          justifyContent: 'space-between',
        },
        modalContainer: {
          maxHeight: 300,
          backgroundColor: 'white',
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          padding: DimensionConstants.sixteen,
          position: 'absolute',
          bottom: 0,
          width: '100%',
        },
        optionItem: {
          height: 50,
          justifyContent: 'center',
        },
        divider: {
          height: 1,
          backgroundColor: 'lightgray',
        },
        rightContainer: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingLeft: 10,
        },
        selectedText: {
          flex: 1,
          color: textColor,
          fontSize: 15,
        },
        errorRow: {
          flexDirection: 'row',
          alignItems: 'center',
          marginTop: 5,
        },
        errorIcon: {
          height: DimensionConstants.eighteen,
          width: DimensionConstants.eighteen,
        },
        errorText: {
          marginLeft: DimensionConstants.nine,
          fontSize: 12,
          color: 'red',
        },
      }),
    [borderColor, textColor, theme],
  );

  const selectedLabel = options.find(
    opt => `${opt.value}` === `${field.value}`,
  )?.label;

  return (
    <View pointerEvents={disabled ? 'none' : 'auto'}>
      {label && (
        <InputLabel
          label={label}
          focus={!!field.value || !!errorMessage}
          labelColor={labelColor}
          isMandatoryField={isMandatoryField}
          disabled={disabled}
        />
      )}

      <Pressable
        onPress={() => {
          if (!disabled) {
            setVisible(true);
            Keyboard.dismiss();
          }
        }}
        style={styles.inputContainer}
      >
        <View style={styles.rightContainer}>
          <View style={styles.rightContainer}>
            <CustomText
              style={{
                fontWeight: '500',
                flexShrink: 1,
                maxWidth: 100,
              }}
              ellipsizeMode="tail"
              numberOfLines={2}
              fontSize={16}
              color={'#C65600'}
            >
              {selectedLabel || 'Select'}
            </CustomText>
            <DownArrowIcon color={'#C65600'} />
          </View>
        </View>
      </Pressable>

      {errorMessage ||
        (!isErrorEnable && (
          <View style={styles.errorRow}>
            <Image
              style={styles.errorIcon}
              source={ImageConstants.errorValid}
            />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ))}

      {/* Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setVisible(false)}>
          <SafeAreaView
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              backgroundColor: 'rgba(0,0,0,0.5)',
            }}
          >
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <CustomText
                  h20
                  fontWeight="600"
                  color="black"
                  style={{ marginBottom: 20, textAlign: 'center' }}
                >
                  Select {modallabel}
                </CustomText>

                <ScrollView>
                  {options.length > 0 ? (
                    options.map(({ label: optLabel, value }) => (
                      <View key={value}>
                        <TouchableOpacity
                          style={styles.optionItem}
                          onPress={() => {
                            field.onChange(value);
                            setVisible(false);
                          }}
                        >
                          <Text
                            style={{
                              color: value === field.value ? 'black' : 'gray',
                              fontSize: 16,
                              fontWeight: value === field.value ? '600' : '400',
                            }}
                          >
                            {optLabel}
                          </Text>
                        </TouchableOpacity>
                        <View style={styles.divider} />
                      </View>
                    ))
                  ) : (
                    <CustomText
                      h16
                      color="black"
                      style={{ textAlign: 'center', padding: 20 }}
                    >
                      No options available
                    </CustomText>
                  )}
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </SafeAreaView>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

export default InputSelect;
