// components/css/HeaderImageCss.ts
import { StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  headerImageContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: height * (124.92 / 844), // keep proportion
    zIndex: 0,
  },
});

export default styles;