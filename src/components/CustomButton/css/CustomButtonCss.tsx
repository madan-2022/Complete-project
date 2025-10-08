import { StyleSheet, Dimensions } from 'react-native';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { ColorConstants } from '../../../constants/ColorConstants';

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  languageButton: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: '#332621',
    borderRadius: 40,
    height: DimensionConstants.fifty,
    shadowColor: '#332621',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 11,
    elevation: 11,
    flexDirection: 'row',
  },

  languageButtonText: {
    color: ColorConstants.iconWithoutSelect,
    fontSize: DimensionConstants.sixteen,
    fontWeight: 300,
  },
});

export default styles;
