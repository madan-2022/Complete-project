import { StyleSheet } from 'react-native';
import { DimensionConstants } from '../../../constants/DimensionConstants';

const registerStyle = StyleSheet.create({
  backArrowTouch: {
    height: DimensionConstants.twentyFive,
    width: DimensionConstants.twentyFive,
    justifyContent: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rightSection: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerStyle: {
    padding: 20,
  },
  rules: {
    width: '100%',
  },
  rule: {
    fontSize: 12,
    marginBottom: 2,
    color: '#808080',
  },

  ruleGrid: {
    marginLeft: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
});

export default registerStyle;
