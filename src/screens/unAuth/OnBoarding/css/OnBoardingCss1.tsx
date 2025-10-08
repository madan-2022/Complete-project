import { StyleSheet, Platform, StatusBar, Dimensions } from "react-native";
import OnBoarding from "..";

const { height: screenHeight, width: screenWidth } = Dimensions.get("window");

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenHeight;

const styles = StyleSheet.create({
  scrollView: {
    borderRadius: 16,
    flexGrow: 1,
  },
    container: {
    flex: 1,
    paddingBottom: hp(26),
    minHeight: screenHeight,
    backgroundColor: "#ffffff",
    justifyContent: "space-between",
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: wp(10),
    paddingRight: wp(20),
    paddingBottom: hp(75.92),
  },
  skipText: {
    color: "#BD5100",
    fontSize: hp(19),
    fontWeight: "bold",
  },
  OnBoardingIllustration: {
    marginBottom: hp (46.6),
    marginTop: hp (107.08),
  },
  mainImage: {
    width: wp(256.86),
    height: hp(218.47),
  },
  introSection: {
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: hp(73),
  },
  title: {
    color: "#332621",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    fontFamily: "Barlow",
  },
  description: {
    color: "#65554F",
    fontSize: 17,
    textAlign: "center",
    width: 250,
    fontFamily: "Barlow",
  },
  progressDots: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: hp(22),
    alignSelf: "center",
  },
  activeDot: {
    width: 53,
    height: 6,
    backgroundColor: "#F1A100",
    borderRadius: 4,
    marginRight: 5,
  },
  inactiveDot: {
    width: 16,
    height: 6,
    backgroundColor: "#E9E9E9",
    borderRadius: 4,
    marginRight: 5,
  },
  nextButtonsContainer: {
    marginHorizontal: wp(16),
  },
});

export default styles;
