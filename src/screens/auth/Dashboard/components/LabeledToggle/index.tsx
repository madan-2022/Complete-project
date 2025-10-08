import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import ToggleSwitch from '../ToggleSwitch';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import { RootState } from '../../../../../redux/Store';
import { useSelector } from 'react-redux';

interface LabeledToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  disabled?: boolean;
  paddingHorizontal:number;
  marginHorizontal:number;
}

const LabeledToggle: React.FC<LabeledToggleProps> = ({
  label,
  value,
  onChange,
  containerStyle,
  labelStyle,
  disabled = false,
  paddingHorizontal,
  marginHorizontal
}) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  return (
    <View style={[styles.container, containerStyle,{padding:paddingHorizontal??10,marginHorizontal:marginHorizontal??10}]}>
      <Text
        style={[styles.label, labelStyle, { color: theme?.primaryTextColor }]}
      >
        {label}
      </Text>
      <ToggleSwitch value={value} onChange={onChange} disabled={disabled} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: DimensionConstants.ten,
    marginHorizontal: DimensionConstants.ten,
  },
  label: {
    fontSize: DimensionConstants.fourteen,
    fontWeight: '300',
  },
});

export default LabeledToggle;
