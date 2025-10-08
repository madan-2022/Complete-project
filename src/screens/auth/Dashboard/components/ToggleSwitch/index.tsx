import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { ColorConstants } from '../../../../../constants/ColorConstants';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';

interface ToggleSwitchProps {
  value: boolean;
  onChange: (newValue: boolean) => void;
  disabled?: boolean;
}

/* gradient palette used when switch is ON */
const GRADIENT = ['#DB2323', '#F6B333', '#FFB000'];

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: disabled ? 0.5 : 1 }]}
      onPress={() => !disabled && onChange(!value)}
      activeOpacity={0.8}
    >
      {/* Track background */}
      {value ? (
        <LinearGradient
          colors={GRADIENT}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.trackFill}
          pointerEvents="none"
        />
      ) : (
        <View
          style={[
            styles.trackFill,
            { backgroundColor: ColorConstants.dividerGray },
          ]}
          pointerEvents="none"
        />
      )}

      {/* Sliding thumb */}
      <View
        style={[styles.thumb, { alignSelf: value ? 'flex-end' : 'flex-start' }]}
      />
    </TouchableOpacity>
  );
};

export default ToggleSwitch;

/* ---------------- styles ---------------- */
const TRACK_HEIGHT = DimensionConstants.thirty;
const TRACK_RADIUS = TRACK_HEIGHT / 2;

const THUMB_SIZE = DimensionConstants.twentyFour;

const styles = StyleSheet.create({
  container: {
    width: DimensionConstants.fifty,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_RADIUS,
    padding: DimensionConstants.three,
    justifyContent: 'center',
    overflow: 'hidden', // masks gradient within rounded track
  },

  /* gradient or grey track fills the rounded container */
  trackFill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: TRACK_RADIUS,
  },

  /* white circular knob */
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: ColorConstants.white,
    elevation: 2,
  },
});
