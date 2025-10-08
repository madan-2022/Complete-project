import { StyleSheet, Dimensions } from 'react-native';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

export const styles = StyleSheet.create({
  pinInputSection: {
    alignItems: 'center',
    marginTop: hp(20),
  },
  instructionText: {
    fontSize: hp(16),
    marginBottom: hp(20),
    color: '#333',
  },
  passwordDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: hp(20),
  },
  passwordDot: {
    width: wp(14),
    height: hp(14),
    borderRadius: wp(7),
    marginHorizontal: wp(6),
  },
  passwordDotFilled: {
    backgroundColor: '#000',
  },
  passwordDotEmpty: {
    backgroundColor: '#ccc',
  },
  numpadContainer: {
    width: '80%',
  },
  numpadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp(10),
  },
  numpadButton: {
    width: wp(60),
    height: hp(60),
    borderRadius: wp(30),
    backgroundColor: '#e6e6e6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numpadButtonText: {
    fontSize: hp(22),
    color: '#000',
  },
  numpadSpecialText: {
    fontSize: hp(24),
    color: '#444',
  },
  image5: {
    width: wp(28),
    height: hp(28),
  },
  cantSignInButton: {
    marginTop: hp(20),
  },
  cantSignInText: {
    color: '#007AFF',
    fontSize: hp(16),
  },
});