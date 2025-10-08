import { StyleSheet } from 'react-native';
import { DimensionConstants } from '../constants/DimensionConstants';

const globalStyle = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
  },

  sideText: {
    width: '16%',
    minHeight: '100%',
    maxHeight: '100%',
    backgroundColor: '#F9F9F9',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderRightColor: '#CCCCCC',
    borderRightWidth: 1,
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },

  innerPadding: {
    paddingLeft: DimensionConstants.twenty,
    paddingRight: DimensionConstants.twenty,
  },

  col12: {
    width: '100%',
    paddingHorizontal: 8,
  },
  col6: {
    width: '50%',
    paddingHorizontal: 8,
  },
  col4: {
    width: '33.33%',
    paddingHorizontal: 8,
  },
  centralContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default globalStyle;
