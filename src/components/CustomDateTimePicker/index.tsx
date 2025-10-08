import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, TextStyle } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import CalendarIcon from '../../assets/icons/CalendarIcon';
import { ColorConstants } from '../../constants/ColorConstants';
import { DimensionConstants, DoubleDimensionConstants } from '../../constants/DimensionConstants';
import { useTranslation } from 'react-i18next';

const CustomDateTimePicker = ({
  value = undefined,
  mode = 'date',
  onChange,
  label = 'Select Date/Time',
  iconColor = ColorConstants.primaryColor // New prop for icon color
}: {
  value?: Date;
  mode?: 'date' | 'time';
  onChange?: (date: Date | undefined) => void;
  label?: string;
  iconColor?: string; // New prop for icon color
}) => {
  const [show, setShow] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [isFocused, setIsFocused] = useState(false);
  const { t } = useTranslation();

  const inputHeight = DimensionConstants.fifty;
  const labelAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(labelAnimation, {
      toValue: isFocused || !!selectedDate ? DimensionConstants.one : DimensionConstants.zero,
      duration: DimensionConstants.twoHundred,
      useNativeDriver: false,
    }).start();
  }, [isFocused, selectedDate]);
  const handleChange = (event: any, date: Date | undefined) => {
    setShow(false);
    if (date) {
      setSelectedDate(date);
      if (onChange) {
        onChange(date);
      }
    } else {
      setSelectedDate(undefined);
      if (onChange) {
        onChange(undefined);
      }
    }
  };

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const labelStyleAnim: TextStyle = {
    position: 'absolute',
    left: DimensionConstants.ten,
    top: labelAnimation.interpolate({
      inputRange: [DimensionConstants.zero, DimensionConstants.one],
      outputRange: [inputHeight / 2 - 10, -10],
    }) as unknown as number,
    fontSize: labelAnimation.interpolate({
      inputRange: [DimensionConstants.zero, DimensionConstants.one],
      outputRange: [DimensionConstants.sixteen, DimensionConstants.fourteen],
    }) as unknown as number,
    color: labelAnimation.interpolate({
      inputRange: [DimensionConstants.zero, DimensionConstants.one],
      outputRange: [ColorConstants.placeholderText, ColorConstants.primaryColor],
    }) as unknown as string,
    opacity: labelAnimation.interpolate({
      inputRange: [DimensionConstants.zero, DimensionConstants.one],
      outputRange: [DimensionConstants.zero, DimensionConstants.one],
    }) as unknown as number,
  };

  const textColor = selectedDate ? 'black' : ColorConstants.gray;
  const displayDate = selectedDate ? selectedDate.toLocaleDateString() : t('chooseDate');

  return (
    <View style={styles.container}>
      <View style={[styles.inputWrapper, { height: inputHeight }]}>
        <Animated.Text style={[styles.label, labelStyleAnim]}>
          {label}
        </Animated.Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setShow(true)}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <Text style={[styles.text, { color: textColor }]}>
            {displayDate}
          </Text>
          <CalendarIcon color={iconColor} />
        </TouchableOpacity>
      </View>
      {show && (
        <DateTimePicker
          value={selectedDate || new Date(0)}
          mode={mode}
          display="default"
          onChange={handleChange}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: DimensionConstants.eight, // Adjusted margin top to 8
    width: '100%',
  },
  inputWrapper: {
    position: 'relative',
    borderWidth: DoubleDimensionConstants.onePointFive,
    borderRadius: DimensionConstants.five,
    borderColor: ColorConstants.lightGray,
    paddingVertical: DimensionConstants.ten,
    justifyContent: 'center',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DimensionConstants.ten,
    justifyContent: 'space-between',
    height: '100%',
    borderRadius: DimensionConstants.five,
  },
  label: {
    position: 'absolute',
    fontWeight: '400',
    left: DimensionConstants.ten,
    fontSize: DimensionConstants.sixteen,
    backgroundColor: ColorConstants.lightwhite,
    paddingHorizontal: DimensionConstants.four,
    zIndex: DimensionConstants.one,
  },
  text: {
    fontSize: DimensionConstants.sixteen,
  },
  icon: {
    marginLeft: DimensionConstants.ten,
  },
});


export default CustomDateTimePicker;
