import { StyleSheet, Dimensions } from 'react-native';
import { DimensionConstants } from '../../../../../../constants/DimensionConstants';


const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Responsive height and width functions
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const styles = StyleSheet.create({
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: DimensionConstants.twenty,
    borderWidth: DimensionConstants.one,
    borderColor: '#F1F1F1',
    paddingVertical: DimensionConstants.sixteen,
    paddingHorizontal: DimensionConstants.twenty,
    marginBottom: DimensionConstants.twelve,
    shadowColor: '#6082B6',
    shadowOpacity: 0.5,
    shadowOffset: {width: DimensionConstants.zero, height: DimensionConstants.four},
    shadowRadius: DimensionConstants.fifteen,
    elevation: DimensionConstants.fifteen,
  },
  optionText: {
    fontSize: DimensionConstants.fifteen,
    fontWeight: 'bold',
    color: '#332621',
    marginLeft: 9
  },
});

export default styles;
