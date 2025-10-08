import React, {FC, useState, useEffect, useRef} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import {Slider} from '@miblanchard/react-native-slider';
import {ColorConstants} from '../../constants/ColorConstants';
import EditIcon from '../../assets/icons/EditIcon';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';
import CustomText from '../CustomText';
import {DimensionConstants} from '../../constants/DimensionConstants';

interface CustomSliderProps {
  min: number;
  max: number;
  minimumValue: string;
  maximumValue: string;
  step?: number;
  initialValue?: number;
  onValueChange?: (value: number) => void;
  header?: string;
  textValue?: string;
}

const CustomSlider: FC<CustomSliderProps> = ({
  minimumValue,
  maximumValue,
  min,
  max,
  step = 1,
  initialValue = 0,
  onValueChange,
  header = '',
  textValue,
}) => {
  const [value, setValue] = useState<number>(initialValue);
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const theme = useSelector((state: RootState) => state.theme.theme);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleValueChange = (value: number | Array<number>) => {
    const newValue = Array.isArray(value) ? value[0] : value;
    setValue(newValue);
    if (onValueChange) onValueChange(newValue);
  };

  const handleInputChange = (text: string) => {
    const cleanText = text.replace(/,/g, '');
    const inputValue = parseInt(cleanText, 10);
    setValue(isNaN(inputValue) ? 0 : inputValue);
  };

  const handleEndEditing = () => {
    if (value < min) {
      setValue(min);
      if (onValueChange) onValueChange(min);
    } else if (value > max) {
      setValue(max);
      if (onValueChange) onValueChange(max);
    } else if (onValueChange) {
      onValueChange(value);
    }
  };

  const toggleEditable = () => {
    setIsEditable(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100); // Adding a slight delay to allow focus
  };

  const handleOutsideClick = () => {
    setIsEditable(false);
    Keyboard.dismiss();
  };

  const renderAboveThumbComponent = () => (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <CustomText
          fontSize={10}
          fontWeight="500"
          color={theme.colors.sliderTextColor}>
          {formatNumberToIndianStyle(value)} {textValue}
        </CustomText>
      </View>
      <View style={styles.triangle} />
    </View>
  );

  const formatNumberToIndianStyle = (number: number): string => {
    const numStr = number.toString().replace(/,/g, '');
    const lastThreeDigits = numStr.slice(-3);
    const otherDigits = numStr.slice(0, -3);
    const formattedOtherDigits = otherDigits.replace(
      /\B(?=(\d{2})+(?!\d))/g,
      ',',
    );
    return otherDigits
      ? `${formattedOtherDigits},${lastThreeDigits}`
      : lastThreeDigits;
  };

  return (
    <TouchableWithoutFeedback onPress={handleOutsideClick}>
      <View style={styles.wrapper}>
        <View style={styles.rowContainer}>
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
              <TextInput
                ref={inputRef}
                value={value.toString()}
                keyboardType="numeric"
                editable={isEditable}
                maxLength={max.toString().length}
                onChangeText={handleInputChange}
                onEndEditing={handleEndEditing} // Trigger validation on losing focus
                style={[
                  styles.input,
                  {color: theme.colors.ToggleWithoutSelected},
                ]}
              />
              <CustomText h14 fontWeight="500" color={theme.colors.lightGray}>
                {textValue}
              </CustomText>
            </View>
            <TouchableOpacity onPress={toggleEditable}>
              <EditIcon color={theme.colors.titleTextColor} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.mt}>
          <Slider
            step={step}
            value={value}
            minimumValue={min}
            maximumValue={max}
            onValueChange={handleValueChange}
            minimumTrackStyle={{
              backgroundColor: theme.colors.sliderChangesColor,
            }}
            maximumTrackStyle={{
              backgroundColor: theme.colors.lightSliderColor,
            }}
            thumbTintColor={ColorConstants.lightYellow}
            thumbStyle={styles.thumb}
            trackStyle={styles.track}
            renderAboveThumbComponent={renderAboveThumbComponent}
          />
        </View>
        {error && (
          <CustomText h12 fontWeight="500" style={{color: 'red'}}>
            {error}
          </CustomText>
        )}
        <View style={styles.rowContainer}>
          <CustomText
            h16
            fontWeight="500"
            color={theme.colors.ToggleWithoutSelected}>
            {minimumValue}
          </CustomText>
          <CustomText
            h16
            fontWeight="500"
            color={theme.colors.ToggleWithoutSelected}>
            {maximumValue}
          </CustomText>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CustomSlider;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: -5,
    alignSelf: 'center',
  },
  labelContainer: {
    backgroundColor: ColorConstants.lightYellow,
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
  mt: {marginTop: 30},
  wrapper: {justifyContent: 'center', flex: 1, paddingHorizontal: 10},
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
  input: {
    color: ColorConstants.black,
    fontSize: 16,
    fontWeight: '700',
    maxWidth: DimensionConstants.seventy,
  },
  thumb: {
    borderColor: '#FECB26',
    borderWidth: 3,
    width: 22,
    height: 22,
    borderRadius: 15,
  },
  track: {height: 12, width: '95%', borderRadius: 20, alignSelf: 'center'},
  headerText: {width: '50%'},
});
