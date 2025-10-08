import { StyleSheet, Dimensions } from 'react-native';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: hp(60),
    position: 'relative',
  },

  centeredLogoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  logo: {
    width: wp(160),
    height: hp(160),
  },
  poweredWrapper: {
    alignItems: 'center',
    marginBottom: hp(20),
  },
  poweredText: {
    fontSize: hp(14),
    color: '#3C2700',
    fontWeight: 'bold',
    marginBottom: hp(8),
  },
  bankLogo: {
    width: wp(100),
    height: hp(30),
  },
});

export default styles;
