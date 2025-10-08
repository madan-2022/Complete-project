import {StyleSheet, Dimensions} from 'react-native';
const { height: screenHeight, width: screenWidth } = Dimensions.get("window");
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenHeight;

const styles = StyleSheet.create({
  iconSmall: {
    width: wp(43),
    height: hp(40),
  },
});

export default styles;
