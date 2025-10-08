import { StyleSheet, Platform, StatusBar, Dimensions } from 'react-native';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

export const styles = StyleSheet.create({
  // Main Container Styles
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: wp(16),
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: hp(20),
  },

  // Header Image Section
  imageContainer: {
    marginBottom: hp(40),
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: wp(20),
  },
  iconImage1: {
    width: wp(42),
    height: hp(42),
    marginTop: hp(-120),
  },
  iconImage2: {
    width: wp(43),
    height: hp(40),
    marginTop: hp(-120),
  },
  overlayImage: {
    position: "absolute",
    bottom: hp(-55),
    right: wp(140),
    left: wp(140),
    borderRadius: wp(18),
    height: hp(68),
    alignSelf: "center",
  },

  // Greeting Text
  greetingText: {
    color: "#332621",
    fontSize: wp(22),
    fontWeight: "bold",
    marginTop: hp(60),
    marginBottom: hp(40),
    alignSelf: "center",
  },

  // Can't Sign In Button
  cantSignInButton: {
    alignItems: 'center',
    paddingVertical: hp(15),
    marginTop: hp(20),
    marginBottom: hp(30),
  },
  cantSignInText: {
    color: '#BD5100',
    fontSize: wp(16),
    fontWeight: '500',
    textDecorationLine: 'underline',
  },

  // Bottom Section
  bottomSection: {
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: hp(30),
  },
  bottomBackground: {
    width: wp(320),
    height: hp(60),
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomImage: {
    width: wp(40),
    height: hp(40),
  }
});