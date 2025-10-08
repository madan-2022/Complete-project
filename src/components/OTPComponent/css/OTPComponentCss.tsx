import { StyleSheet, Dimensions } from 'react-native';
import { DimensionConstants } from '../../../constants/DimensionConstants';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenHeight;

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: DimensionConstants.twenty,
    borderTopRightRadius: DimensionConstants.twenty,
    paddingVertical: DimensionConstants.thirty,
    paddingHorizontal: DimensionConstants.twenty,
  },
  handleBar: {
    alignSelf: 'center',
    width: wp(48),
    height: DimensionConstants.five,
    backgroundColor: '#ccc',
    borderRadius: 2.5,
    marginBottom: hp(61),
  },
  title: {
    color: '#000',
    fontSize: DimensionConstants.sixteen,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: DimensionConstants.twelve,
  },
  subtitle: {
    color: '#C98900',
    fontSize: hp(14),
    textAlign: 'center',
    marginBottom: hp(20),
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: hp(20),
  },
  otpBox: {
    width: hp(69),
    height: hp(69),
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: hp(28),
    fontWeight: 'bold',
    color: '#000',
    fontFamily: 'Barlow',
  },
  timerText: {
    color: '#1A1A1A',
    textAlign: 'center',
  },
  resendText: {
    marginTop: 10,
    color: '#000',
    fontWeight: '600',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});

export default styles;
