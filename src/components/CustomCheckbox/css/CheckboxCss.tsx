import { StyleSheet } from 'react-native';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { ColorConstants } from '../../../constants/ColorConstants';

export const CheckboxCss = StyleSheet.create({
  checkbox: {
    width: DimensionConstants.twenty,
    height: DimensionConstants.twenty,
    borderRadius: DimensionConstants.five,
    borderWidth: DimensionConstants.one,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    tintColor: ColorConstants.white, // Change icon color if needed
  },
  container: {
    flex: DimensionConstants.one,
    flexDirection: 'row',
  },
  label: {
    fontSize: DimensionConstants.sixteen,
    marginBottom: DimensionConstants.ten,
  },
});
