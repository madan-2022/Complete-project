import React, { useState, useCallback } from 'react';
import {
  View,
  Image,
  TextInput,
  StyleSheet,
  LayoutChangeEvent,
  Text,
} from 'react-native';
import { Controller, Control } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { RootState } from '../../redux/Store';
import CustomText from '../CustomText';
import { ColorConstants } from '../../constants/ColorConstants';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { ImageConstants } from '../../constants/ImageConstants';

interface RowInputProps<T extends Record<string, any>> {
  name: keyof T;
  control: Control<T>;
  min: number;
  max: number;
  color: string;
  showIcon?: boolean;
  fontSize?: number;
  label?: string;
  onValueChange?: () => void;
}

function RowInput<T extends Record<string, any>>({
  name,
  control,
  min,
  max,
  color,
  showIcon = false,
  fontSize = 20,
  label,
  onValueChange,
}: RowInputProps<T>) {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const [width, setWidth] = useState(0);

  const measure = useCallback(
    ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width),
    [],
  );

  return (
    <Controller
      control={control}
      name={name as string}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const txt = String(value ?? '');

        return (
          <View style={styles.wrapper}>
            <View style={styles.row} onLayout={measure}>
              {showIcon && (
                <Image
                  source={ImageConstants.CurrencyLogo}
                  style={styles.icon}
                  resizeMode="contain"
                />
              )}

              <TextInput
                style={[styles.input, { color: theme?.primaryColor, fontSize }]}
                keyboardType="numeric"
                value={txt}
                onChangeText={raw => {
                  const num = parseInt(raw.replace(/[^0-9]/g, ''), 10);
                  if (!isNaN(num)) {
                    onChange(num); // let Yup handle it
                    onValueChange?.();
                  } else {
                    onChange('');
                    onValueChange?.();
                  }
                }}
              />

              {label && (
                <CustomText
                  h18
                  color={theme?.darkText}
                  h18Style={{ marginLeft: 4 }}
                >
                  {label}
                </CustomText>
              )}
            </View>

            <View style={[styles.underline, { width }]} />

            {error && (
              <Text style={{ color: 'red', fontSize: 12, marginTop: 2 }}>
                {error.message}
              </Text>
            )}
          </View>
        );
      }}
    />
  );
}

export default RowInput;

const styles = StyleSheet.create({
  wrapper: { alignItems: 'flex-start', paddingBottom: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    alignSelf: 'flex-start',
  },
  icon: {
    width: 18,
    height: 18,
    marginRight: DimensionConstants.five,
  },
  input: {
    fontWeight: '600',
    padding: 0,
    minWidth: 40,
  },
  underline: {
    height: 1,
    backgroundColor: ColorConstants.dividerGray,
  },
});
