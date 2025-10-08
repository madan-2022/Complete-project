import {StyleSheet} from 'react-native';
import {Platform, StatusBar, Dimensions} from 'react-native';

const {height: screenHeight, width: screenWidth} = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

// Styles for the component
export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: wp(16),
  },
  imageContainer: {
    marginBottom: hp(80),
  },
  imageBackground: {
    borderRadius: wp(16),
  },
  imageBackgroundContainer: {
    paddingTop: hp(8),
    paddingBottom: hp(92),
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
  greetingText: {
    color: "#332621",
    fontSize: wp(22),
    fontWeight: "bold",
    marginBottom: hp(55),
    alignSelf: "center",
  },
  inputContainer: {
    marginBottom: hp(15),
    marginHorizontal: wp(20),
  },
  textInput: {
    color: "#4D4D4D",
    fontSize: wp(14),
    marginBottom: hp(14),
    backgroundColor: "#FFFFFF",
    borderColor: "#CCCCCC",
    borderRadius: wp(16),
    borderWidth: 1,
    paddingVertical: hp(21),
    paddingLeft: wp(20),
    paddingRight: wp(40),
  },
  passwordInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#CCCCCC",
    borderRadius: wp(16),
    borderWidth: 1,
    marginBottom: hp(10),
  },
  passwordInput: {
    color: "#4D4D4D",
    fontSize: wp(16),
    flex: 1,
    paddingVertical: hp(14),
    paddingLeft: wp(20),
  },
  passwordToggleButton: {
    padding: wp(10),
  },
  passwordButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#CCCCCC",
    borderRadius: wp(16),
    borderWidth: 1,
    paddingVertical: hp(14),
    paddingHorizontal: wp(20),
  },
  passwordButtonText: {
    color: "#4D4D4D",
    fontSize: wp(16),
    flex: 1,
  },
  passwordButtonImage: {
    borderRadius: wp(16),
    width: wp(24),
    height: hp(24),
  },
  forgotPasswordText: {
    color: "#BD5100",
    fontSize: wp(16),
    fontWeight: "bold",
    marginTop: hp(10),
  },
  signInButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#332621",
    borderRadius: wp(48),
    paddingVertical: hp(18),
    marginHorizontal: wp(20),
    marginBottom: hp(10),
  },
  signInButtonText: {
    color: "#FFFFFF",
    fontSize: wp(16),
    fontWeight: "bold",
    marginRight: wp(7),
  },
  signInButtonImage: {
    borderRadius: wp(48),
    width: wp(24),
    height: hp(24),
  },
  separator: {
    height: hp(1),
    backgroundColor: "#E5E5E5",
    marginBottom: hp(16),
    marginHorizontal: wp(20),
  },
  biometricButton: {
    alignItems: "center",
    borderColor: "#BD5100",
    borderRadius: wp(40),
    borderWidth: 1,
    paddingVertical: hp(10),
    marginBottom: hp(105),
    marginHorizontal: wp(20),
    shadowColor: "#00000012",
    shadowOpacity: 0.1,
    shadowOffset: {
      width: 0,
      height: hp(4),
    },
    shadowRadius: wp(11),
    elevation: 11,
  },
  biometricButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: wp(3),
  },
  biometricButtonImage: {
    width: wp(32),
    height: hp(32),
    marginRight: wp(8),
  },
  biometricButtonText: {
    color: "#BD5100",
    fontSize: wp(17),
    fontWeight: "bold",
  },
  newCustomerText: {
    color: "#3C2700",
    fontSize: wp(17),
    fontWeight: "bold",
    marginBottom: hp(34),
    alignSelf: "center",
  },
  createAccountText: {
    color: "#BD5100",
    fontSize: wp(17),
    fontWeight: "bold",
    marginBottom: hp(34),
    alignSelf: "center",
  },
  customerTextContainer: {
    
  },
});