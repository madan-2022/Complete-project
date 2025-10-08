import { StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get("window");

const styles = StyleSheet.create({


  introImage: {
    width: 120,
    height: height * (72 / 844),
    marginBottom: height * (16 / 844),
    alignSelf: "center" as const,
  },
});

export default styles;