import { StyleSheet, Dimensions } from 'react-native';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Responsive height and width functions
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const styles = StyleSheet.create({
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: hp(20),
    borderWidth: 1,
    borderColor: '#F1F1F1',
    paddingVertical: hp(16),
    paddingHorizontal: wp(20),
    marginBottom: hp(12),
    shadowColor: '#6082B6',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 15,
    elevation: 15,
  },
  optionText: {
    color: '#332621',
    // flex: 1,
    // marginVertical: 3,
  },
});

export default styles;
