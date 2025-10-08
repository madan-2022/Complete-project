// CustomGradientSlider.tsx
import React, { FC, useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

interface GradientSliderProps {
  label: string;
  min: number;
  max: number;
  unit?: string;
  defaultValue?: number;
  step?: number;
  onValueChange?: (value: number) => void;
}

const THUMB_SIZE = 24;
const TRACK_HEIGHT = 6;

const GradientSlider: FC<GradientSliderProps> = ({
  label,
  min,
  max,
  unit = '',
  defaultValue = min,
  step = 1,
  onValueChange,
}) => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const [value, setValue] = useState(defaultValue);
  const [trackW, setTrackW] = useState(0);
  const knobX = useRef(new Animated.Value(0)).current;

  const gradientColors = useMemo(() => ['#F29300', '#FF8C00', '#FFB000'], []);

  const valueToPosition = (v: number) => ((v - min) / (max - min)) * trackW;

  const positionToValue = (x: number) => {
    const raw = min + (x / trackW) * (max - min);
    const stepped = Math.round(raw / step) * step;
    return Math.max(min, Math.min(max, stepped));
  };

  const emitChange = (v: number) => {
    setValue(v);
    onValueChange?.(v);
  };

  useEffect(() => {
    if (trackW === 0) return;
    knobX.setValue(valueToPosition(defaultValue));
  }, [trackW, defaultValue]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        knobX.setOffset(knobX.__getValue());
        knobX.setValue(0);
      },
      onPanResponderMove: (_, g) => {
        const dx = g.dx + (knobX as any)._offset;
        const clamped = Math.max(0, Math.min(trackW, dx));
        knobX.setValue(clamped - (knobX as any)._offset);
        emitChange(positionToValue(clamped));
      },
      onPanResponderRelease: () => {
        knobX.flattenOffset();
        const snapped = valueToPosition(value);
        Animated.timing(knobX, {
          toValue: snapped,
          duration: 100,
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  const onTrackLayout = ({ nativeEvent }: LayoutChangeEvent) => {
    setTrackW(nativeEvent.layout.width);
  };

  return (
    <View style={styles.wrapper}>
      {/* Label above */}
      <Text style={[styles.label, { color: theme.lightText }]}>{label}</Text>

      <View style={styles.row}>
        {/* Value on left */}
        <Text style={[styles.valueText, { color: theme.primaryTextColor }]}>
          {value}
          {unit}
        </Text>

        {/* Track with gradient & thumb */}
        <View style={styles.trackWrapper} onLayout={onTrackLayout}>
          <LinearGradient
            colors={gradientColors}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.gradientTrack}
          />

          {trackW > 0 && (
            <Animated.View
              {...panResponder.panHandlers}
              style={[
                styles.thumb,
                {
                  transform: [
                    {
                      translateX: knobX.interpolate({
                        inputRange: [0, trackW],
                        outputRange: [-THUMB_SIZE / 2, trackW - THUMB_SIZE / 2],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                },
              ]}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default GradientSlider;

export interface SliderConfig {
  key: string;
  label: string;
  min: number;
  max: number;
  unit?: string;
  defaultValue?: number;
  step?: number;
}

interface MultiProps {
  sliders: SliderConfig[];
  onChange?: (values: Record<string, number>) => void;
}

export const MultiGradientSliders: FC<MultiProps> = ({ sliders, onChange }) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(sliders.map(s => [s.key, s.defaultValue ?? s.min])),
  );

  const handleChange = (key: string, v: number) => {
    const next = { ...values, [key]: v };
    setValues(next);
    onChange?.(next);
  };

  return (
    <View
      style={[styles.multiWrapper, { backgroundColor: theme.backgroundColor }]}
    >
      {sliders.map(s => (
        <GradientSlider
          key={s.key}
          label={s.label}
          min={s.min}
          max={s.max}
          unit={s.unit}
          step={s.step}
          defaultValue={s.defaultValue ?? s.min}
          onValueChange={v => handleChange(s.key, v)}
        />
      ))}
    </View>
  );
};

/* Styles */
const styles = StyleSheet.create({
  multiWrapper: { paddingVertical: 24 },
  wrapper: { marginBottom: 24 },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
    marginLeft: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  valueText: {
    fontSize: 24,
    fontWeight: '700',
    width: 36,
  },
  trackWrapper: {
    flex: 1,
    height: THUMB_SIZE,
    justifyContent: 'center',
  },
  gradientTrack: {
    width: '100%',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
  },
  thumb: {
    position: 'absolute',
    top: (THUMB_SIZE - TRACK_HEIGHT) / 2 - (THUMB_SIZE - TRACK_HEIGHT) / 2,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#F36D00',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
});
