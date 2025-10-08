import React, { useState } from 'react';
import { View, StyleSheet, Text, LayoutChangeEvent } from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';

import { ColorConstants } from '../../../../../constants/ColorConstants';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import { RootState } from '../../../../../redux/Store';

interface CustomSliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (val: number) => void;
  label?: string;
}

const TRACK_HEIGHT = 7;
const THUMB_SIZE = DimensionConstants.twenty; // 20 px
const GRADIENT = ['#F29300', '#F6B333', '#ED3F00'];

const CustomSlider: React.FC<CustomSliderProps> = ({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
}) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  /* measure full track width so we can grow the filled bar */
  const [trackW, setTrackW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) =>
    setTrackW(e.nativeEvent.layout.width);

  const clampedValue = Math.min(Math.max(value, min), max);
  const filledWidth = (trackW * (clampedValue - min)) / (max - min);

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: theme.grayText }]}>{label}</Text>
      )}

      <View style={styles.sliderRow}>
        {/* numeric value + baseline */}
        <View style={styles.valueBox}>
          <Text style={styles.value}>{value}</Text>
          <View
            style={{ backgroundColor: theme.borderColor, height: 1, width: 15 }}
          />
        </View>

        {/* slider */}
        <View style={styles.sliderWrapper} onLayout={onLayout}>
          {/* grey full rail */}
          <View style={styles.greyBar} />

          {/* coloured filled portion */}
          {trackW > 0 && (
            <LinearGradient
              colors={GRADIENT}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={[styles.filledBar, { width: filledWidth }]}
            />
          )}

          {/* interactive slider with transparent rails */}
          <Slider
            value={value}
            onValueChange={v => onChange(Array.isArray(v) ? v[0] : v)}
            minimumValue={min}
            maximumValue={max}
            step={step}
            minimumTrackTintColor="transparent"
            maximumTrackTintColor="transparent"
            trackStyle={styles.invisibleTrack}
            thumbTintColor={ColorConstants.progressOrange}
            thumbStyle={styles.thumb}
          />
        </View>
      </View>
    </View>
  );
};

export default CustomSlider;

/* ───────── styles ───────── */
const styles = StyleSheet.create({
  container: {
    borderRadius: DimensionConstants.ten,
    marginHorizontal: DimensionConstants.ten,
    paddingHorizontal: DimensionConstants.ten,
    paddingTop: DimensionConstants.ten,
    paddingBottom: DimensionConstants.five,
    marginBottom: DimensionConstants.ten,
  },
  label: {
    fontSize: DimensionConstants.fourteen,
    marginBottom: DimensionConstants.five,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueBox: {
    minWidth: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DimensionConstants.five,
  },
  value: {
    fontSize: DimensionConstants.fourteen,
    fontWeight: '500',
    color: ColorConstants.black,
  },
  sliderWrapper: {
    flex: 1,
    height: THUMB_SIZE,
    justifyContent: 'center',
  },

  /* full grey rail */
  greyBar: {
    position: 'absolute',
    width: '100%',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: ColorConstants.dividerGray,
    top: (THUMB_SIZE - TRACK_HEIGHT) / 2,
  },

  /* coloured portion grows from left */
  filledBar: {
    position: 'absolute',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    top: (THUMB_SIZE - TRACK_HEIGHT) / 2,
  },

  /* slider rails invisible – we render them ourselves */
  invisibleTrack: {
    height: TRACK_HEIGHT,
    backgroundColor: 'transparent',
  },

  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    borderWidth: 3,
    borderColor: ColorConstants.white,
    backgroundColor: ColorConstants.progressOrange,
    elevation: 3,
  },
});
