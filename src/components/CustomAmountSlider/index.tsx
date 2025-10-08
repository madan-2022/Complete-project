import React, { useState } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent } from 'react-native';
import { Slider } from '@miblanchard/react-native-slider';
import LinearGradient from 'react-native-linear-gradient';

import { ColorConstants } from '../../constants/ColorConstants';
import { DimensionConstants } from '../../constants/DimensionConstants';

interface Props {
  min: number | string;
  max: number | string;
  value: number | string;
  onChange: (v: number) => void;
  step?: number;
  unit?: string;
  trackGradient?: string[];
  showSideLabels?: boolean;
}

const GRADIENT = ['#8d6900', '#c79600'];
const THUMB = DimensionConstants.twentyFour;
const TRACK = 7;

const AmountSlider: React.FC<Props> = ({
  min,
  max,
  value,
  onChange,
  step = 100,
  unit = '',
  trackGradient = GRADIENT,
  showSideLabels = false,
}) => {
  const [trackW, setTrackW] = useState(0);

  const minN = Number(min);
  const maxN = Number(max);
  const valN = Number(value);
  const clampedVal = Math.max(minN, Math.min(maxN, valN));

  const onTrackLayout = ({ nativeEvent }: LayoutChangeEvent) =>
    setTrackW(nativeEvent.layout.width);

  const filled = (trackW * (clampedVal - minN)) / (maxN - minN);

  const formattedMin = format(minN, unit);
  const formattedMax = format(maxN, unit);

  return (
    <View style={styles.wrapper}>
      {!showSideLabels && (
        <View style={styles.topRow}>
          <Text style={styles.topLabel}>{formattedMin}</Text>
          <Text style={styles.topLabel}>{formattedMax}</Text>
        </View>
      )}

      <View style={styles.row}>
        {showSideLabels && (
          <Text style={[styles.sideLabel, { width: unit ? 40 : 30 }]}>
            {formattedMin}
          </Text>
        )}

        <View
          style={[
            styles.sliderBox,
            showSideLabels
              ? null
              : { paddingHorizontal: showSideLabels ? 8 : 0 },
          ]}
          onLayout={onTrackLayout}
        >
          <View style={styles.greyBar} />
          {trackW > 0 && (
            <LinearGradient
              colors={trackGradient}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={[styles.filledBar, { width: filled }]}
            />
          )}

          <Slider
            value={clampedVal}
            onValueChange={v => onChange(Array.isArray(v) ? v[0] : v)}
            minimumValue={minN}
            maximumValue={maxN}
            step={step}
            minimumTrackTintColor="transparent"
            maximumTrackTintColor="transparent"
            trackStyle={styles.transparentTrack}
            thumbTintColor={ColorConstants.progressOrange}
            thumbStyle={styles.thumb}
          />
        </View>

        {showSideLabels && <Text style={styles.sideLabel}>{formattedMax}</Text>}
      </View>
    </View>
  );
};

export default AmountSlider;

const format = (n: number, unit: string) =>
  n >= 1000 ? `${(n).toLocaleString()}${unit}` : `${n}${unit}`;

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: DimensionConstants.ten,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DimensionConstants.six,
  },
  topLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sideLabel: {
    width: 40,
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
    textAlign: 'center',
  },
  sliderBox: {
    flex: 1,
    height: THUMB,
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  greyBar: {
    position: 'absolute',
    width: '100%',
    height: TRACK,
    borderRadius: TRACK / 2,
    backgroundColor: ColorConstants.dividerGray,
    top: (THUMB - TRACK) / 2,
  },
  filledBar: {
    position: 'absolute',
    height: TRACK,
    borderRadius: TRACK / 2,
    top: (THUMB - TRACK) / 2,
  },
  transparentTrack: {
    height: TRACK,
    backgroundColor: 'transparent',
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    borderWidth: 3,
    borderColor: ColorConstants.white,
    backgroundColor: ColorConstants.progressOrange,
    elevation: 3,
  },
});
