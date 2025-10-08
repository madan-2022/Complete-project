import React from "react";
import { ImageBackground } from "react-native";
import styles from "./css/HeaderImageCss";

const HeaderImage: React.FC = () => {
  return (
    <ImageBackground
      source={require("../../assets/images/Frame.png")}
      style={styles.headerImageContainer}
    />
  );
};

export default HeaderImage;
