import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Control, useController } from 'react-hook-form';
import { ColorConstants } from '../../constants/ColorConstants';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { RootState } from '../../redux/Store';
import { useSelector } from 'react-redux';

/* ---------- component props ---------- */
interface Props<FormT extends object> {
  /** field name in useForm's defaultValues */
  name: keyof FormT & string;
  /** left‑hand label */
  label: string;
  /** react‑hook‑form control object */
  control: Control<FormT>;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad' | 'number-pad';
}

function SmallLabeledInput<FormT extends object>({
  name,
  label,
  control,
  placeholder,
  keyboardType = 'numeric',
}: Props<FormT>) {
  /* useController wires the input to RHF */
  const { field, fieldState } = useController({ name, control });
  const theme = useSelector((state: RootState) => state.theme.theme);

  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: theme?.primaryTextColor }]}>
        {label}
      </Text>

      <TextInput
        style={[
          styles.input,
          fieldState.error && { borderColor: ColorConstants.errorRed },
        ]}
        selectionColor={theme?.primaryColor}
        value={String(field.value ?? '')}
        onChangeText={field.onChange}
        placeholder={placeholder}
        keyboardType={keyboardType}
      />
    </View>
  );
}

export default SmallLabeledInput;

/* ---------- styles ---------- */
const INPUT_H = 36;
const INPUT_W = 80;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: DimensionConstants.ten,
    paddingVertical: DimensionConstants.eight,
    marginHorizontal: DimensionConstants.ten,
  },
  label: {
    flex: 1,
    fontSize: DimensionConstants.fourteen,
    fontWeight: '300',
    color: '#332621',
    marginRight: DimensionConstants.ten,
  },
  input: {
    width: INPUT_W,
    height: INPUT_H,
    borderWidth: 1,
    borderColor: ColorConstants.dividerGray,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 0,
    textAlignVertical: 'center',
    lineHeight: DimensionConstants.fourteen,

    fontSize: DimensionConstants.fourteen,
    color: ColorConstants.black,
    backgroundColor: ColorConstants.white,
  },
});
