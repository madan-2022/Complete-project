// components/IntroImage.js
import React from "react";
import { View, Image, Text } from "react-native";
import styles from "./css/SelectLanguageImageCss";

const SelectLanguageImage = () => {
  return (

      <Image
        source={{
          uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/t56pqnf1_expires_30_days.png",
        }}
        resizeMode="contain"
        style={styles.introImage}
      />

  );
};

export default SelectLanguageImage;
