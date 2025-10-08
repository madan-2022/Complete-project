import React, { FC, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  TextInput,
  Platform
} from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';
import { ColorConstants } from '../../constants/ColorConstants';
import EditIcon from '../../assets/icons/EditIcon';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import CustomText from '../CustomText';
import { Controller } from 'react-hook-form';
import CustomInput, { INPUT_TYPE } from '../CustomInput';
import { DimensionConstants } from '../../constants/DimensionConstants';
import Spacing from '../Spacing';
import { trimNumber } from '../../utils/utils';

interface CustomSliderProps {
  step?: number;
  maxLength?: number;
  minimumValue: number;
  maximumValue: number;
  value?: number;
  header?: string;
  control: any;
  labelType?: string;
  name: string;
  errorMessage?: string;
  disabled?: boolean;
  isSliderBG?:string
}

const CustomSliders: FC<CustomSliderProps> = ({
  name,
  minimumValue,
  maximumValue,
  step = 1,
  value = 0,
  header = '',
  labelType,
  control,
  errorMessage = '',
  disabled = false,
  isSliderBG
}) => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const inputRef = useRef<any>();

  const toggleEditable = () => {
    setIsEditable(true);
    setTimeout(() => {
      inputRef.current?.focus(); // Focus the input when edit mode is enabled
    }, 100);
  };

  const handleOutsideClick = () => {
    setIsEditable(false); // Disable edit mode on outside click
    Keyboard.dismiss();
  };

  const renderAboveThumbComponent = (arg: number) => (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <CustomText
          fontSize={10}
          fontWeight="500"
          color={theme.colors.sliderTextColor}>
          {trimNumber(Number(arg), true) + " " + labelType}
        </CustomText>
      </View>
      <View style={styles.triangle} />
    </View>
  );

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => (
        <TouchableWithoutFeedback onPress={handleOutsideClick}>
          <View style={styles.wrapper}>
            <View style={[styles.rowContainer, { paddingHorizontal: 20 }]}>
              {header && (
                <View style={styles.headerText}>
                  <CustomText
                    h16
                    color={theme.colors.titleTextColor}
                    fontWeight="600">
                    {header}
                  </CustomText>
                </View>
              )}

              <View style={styles.rightRowContainer}>
                <View style={styles.textinputContainer}>
                  <CustomInput
                    name={name}
                    control={control}
                    valueType={INPUT_TYPE.AMOUNT}
                    maxLength={16}
                    isSlider
                    customStyles={styles?.customInputStyle}
                    disabled={!isEditable}
                    minValue={minimumValue}
                    maxValue={maximumValue}
                    isSliderBG={isSliderBG}
                  />
                  <CustomText
                    h14
                    fontWeight="500"
                    h14Style={{marginHorizontal:Platform.OS == "ios" ? 10 : 0}}
                    color={theme.colors.lightGray}>
                    {labelType}
                  </CustomText>
                </View>
                <TouchableOpacity onPress={toggleEditable} style={{ marginRight: 1 }}>
                  <EditIcon color={theme.colors.titleTextColor} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={[styles.mt, { paddingHorizontal: 20, }]}>
              <Slider
                step={step}
                value={value || 10000}
                minimumValue={minimumValue}
                maximumValue={maximumValue}
                onValueChange={onChange}
                minimumTrackStyle={{
                  backgroundColor: theme.colors.sliderChangesColor,
                }}
                maximumTrackStyle={{
                  backgroundColor: theme.colors.lightSliderColor,
                }}
                thumbTintColor={ColorConstants.lightYellow}
                thumbStyle={styles.thumb}
                trackStyle={styles.track}
                renderAboveThumbComponent={() =>
                  renderAboveThumbComponent(value)
                }
              />
            </View>

            <View style={[styles.rowContainer, { paddingHorizontal: 20 }]}>
              <CustomText
                h16
                fontWeight="500"
                color={theme.colors.ToggleWithoutSelected}>
                {trimNumber(minimumValue, true)}  {labelType}
              </CustomText>
              <CustomText
                h16
                fontWeight="500"
                color={theme.colors.ToggleWithoutSelected}>
                {trimNumber(maximumValue, true)} {labelType}
              </CustomText>
            </View>

            <Spacing height={DimensionConstants?.five} />

            <CustomText h12 fontWeight="500" style={{ color: theme?.colors?.red, height: 16, paddingHorizontal: 20 }}>
              {errorMessage && errorMessage}
            </CustomText>

            <Spacing height={DimensionConstants?.five} />
          </View>
        </TouchableWithoutFeedback>
      )}
    />
  );
};

export default CustomSliders;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: -5,
    alignSelf: 'center',
    paddingHorizontal: 10

  },
  labelContainer: {
    backgroundColor: ColorConstants.lightYellow,
    marginEnd: 10,
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  triangle: {
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: ColorConstants.lightYellow,
  },
  mt: { marginTop: 30 },
  wrapper: { justifyContent: 'center', flex: 1, },

  rightRowContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
    marginTop: 11,
  },

  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textinputContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: ColorConstants.borderColor,
    paddingHorizontal: 5,
  },
  thumb: {
    borderColor: '#FECB26',
    borderWidth: 3,
    width: 22,
    height: 22,
    borderRadius: 15,
  },
  track: { height: 12, width: '95%', borderRadius: 20, alignSelf: 'center' },
  headerText: { width: '50%' },
  customInputStyle: {
    minHeight: 15,
    alignItems: "center",
    // top: 0.5,
    
    paddingVertical: 0,
    height: 18,
    backgroundColor: "white"
  }
});
