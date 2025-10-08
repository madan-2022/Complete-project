import React from 'react';
import { Text as RNText, StyleSheet, TextStyle, TextProps } from 'react-native';
import { ColorConstants } from '../../constants/ColorConstants';
import { DimensionConstants } from '../../constants/DimensionConstants';
import i18next from 'i18next';
type FontWeight =
  | 100
  | 200
  | 300
  | 400
  | 500
  | 600
  | 700
  | 800
  | 900
  | '100'
  | '200'
  | '300'
  | '400'
  | '500'
  | '600'
  | '700'
  | '800'
  | '900'
  | 'normal'
  | 'bold'
  | 'ultralight'
  | 'thin'
  | 'light'
  | 'medium'
  | 'semibold'
  | 'heavy';

interface CustomTextProps extends TextProps {
  h1?: boolean;
  h2?: boolean;
  h3?: boolean;
  h4?: boolean;
  h8?: boolean;
  h12?: boolean;
  h10?: boolean;
  h14?: boolean;
  h15?: boolean;
  h16?: boolean;
  h18?: boolean;
  h20?: boolean;
  h22?: boolean;
  h24?: boolean;
  h26?: boolean;
  h27?: boolean;
  h28?: boolean;
  h30?: boolean;
  h1Style?: TextStyle;
  h2Style?: TextStyle;
  h3Style?: TextStyle;
  h4Style?: TextStyle;
  h8Style?: TextStyle;
  h10Style?: TextStyle;
  h12Style?: TextStyle;
  h14Style?: TextStyle;
  h15Style?: TextStyle;
  h16Style?: TextStyle;
  h18Style?: TextStyle;
  h20Style?: TextStyle;
  h22Style?: TextStyle;
  h24Style?: TextStyle;
  h26Style?: TextStyle;
  h27Style?: TextStyle;
  h28Style?: TextStyle;
  h30Style?: TextStyle;
  style?: TextStyle | TextStyle[];
  fontWeight?: FontWeight;
  color?: string;
  fontFamily?: string;
  fontSize?: number;
  children?: React.ReactNode;
}

const fontFamilies: any = {
  karbon: {
    hairline: 'Karbon-Hairline',
    thin: 'Karbon-Thin',
    light: 'Karbon-Light',
    regular: 'Karbon-Regular',
    medium: 'Karbon-Medium',
    semibold: 'Karbon-Semibold',
    bold: 'Karbon-Bold',
  },
  luma: {
    light: 'Luma-Light',
    regular: 'Luma-Regular',
    semibold: 'Luma-SemiBold',
    thin: 'Luma-Thin',
  },
};

const CustomText: React.FC<CustomTextProps> = ({
  h1,
  h2,
  h3,
  h4,
  h8,
  h10,
  h12,
  h14,
  h15,
  h16,
  h18,
  h20,
  h22,
  h24,
  h26,
  h27,
  h28,
  h30,
  h1Style,
  h2Style,
  h3Style,
  h4Style,
  h8Style,
  h12Style,
  h10Style,
  h14Style,
  h15Style,
  h16Style,
  h18Style,
  h20Style,
  h22Style,
  h24Style,
  h26Style,
  h27Style,
  h28Style,
  h30Style,
  style,
  fontWeight,
  color,
  fontFamily,
  fontSize,
  children,
  ...rest
}) => {
  const isArabic = i18next.language === 'ar'; // Detect the language using i18next

  const selectedFontFamilies = isArabic
    ? fontFamilies.luma
    : fontFamilies.karbon;

  const defaultStyles = StyleSheet.create({
    h1: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.thirtyTwo,
      fontFamily: selectedFontFamilies.bold,
    },
    h2: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentyEight,
      fontFamily: selectedFontFamilies.regular,
    },
    h3: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentyFour,
      fontFamily: selectedFontFamilies.bold,
    },
    h4: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twenty,
      fontFamily: selectedFontFamilies.regular,
    },
    h8: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.eight,
      fontFamily: selectedFontFamilies.semibold,
    },
    h10: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.ten,
      fontFamily: selectedFontFamilies.regular,
    },
    h12: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twelve,
      fontFamily: selectedFontFamilies.regular,
    },
    h14: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.fourteen,
      fontFamily: selectedFontFamilies.bold,
    },
    h15: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.fifteen,
      fontFamily: selectedFontFamilies.regular,
    },
    h16: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.sixteen,
      fontFamily: selectedFontFamilies.regular,
    },
    h18: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.eighteen,
      fontFamily: selectedFontFamilies.regular,
    },
    h20: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twenty,
      fontFamily: selectedFontFamilies.regular,
    },
    h22: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentyTwo,
      fontFamily: selectedFontFamilies.regular,
    },
    h24: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentyFour,
      fontFamily: selectedFontFamilies.regular,
    },
    h26: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentySix,
      fontFamily: selectedFontFamilies.regular,
    },
    h27: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentySeven,
      fontFamily: selectedFontFamilies.regular,
    },
    h28: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.twentySeven,
      fontFamily: selectedFontFamilies.regular,
    },
    h30: {
      color: ColorConstants.white,
      fontSize: DimensionConstants.thirty,
      fontFamily: selectedFontFamilies.regular,
    },
  });

  let textStyle: TextStyle = {};

  // Apply default styles based on heading props
  if (h1) textStyle = { ...defaultStyles.h1, ...h1Style };
  else if (h2) textStyle = { ...defaultStyles.h2, ...h2Style };
  else if (h3) textStyle = { ...defaultStyles.h3, ...h3Style };
  else if (h4) textStyle = { ...defaultStyles.h4, ...h4Style };
  else if (h8) textStyle = { ...defaultStyles.h8, ...h8Style };
  else if (h10) textStyle = { ...defaultStyles.h10, ...h10Style };
  else if (h12) textStyle = { ...defaultStyles.h12, ...h12Style };
  else if (h14) textStyle = { ...defaultStyles.h14, ...h14Style };
  else if (h15) textStyle = { ...defaultStyles.h15, ...h15Style };
  else if (h16) textStyle = { ...defaultStyles.h16, ...h16Style };
  else if (h18) textStyle = { ...defaultStyles.h18, ...h18Style };
  else if (h20) textStyle = { ...defaultStyles.h20, ...h20Style };
  else if (h22) textStyle = { ...defaultStyles.h22, ...h22Style };
  else if (h24) textStyle = { ...defaultStyles.h24, ...h24Style };
  else if (h26) textStyle = { ...defaultStyles.h26, ...h26Style };
  else if (h27) textStyle = { ...defaultStyles.h27, ...h27Style };
  else if (h28) textStyle = { ...defaultStyles.h28, ...h28Style };
  else if (h30) textStyle = { ...defaultStyles.h30, ...h30Style };

  // Map fontWeight to a corresponding fontFamily if no custom fontFamily is provided
  if (fontFamily) {
    textStyle.fontFamily = fontFamily;
  } else if (fontWeight) {
    switch (fontWeight) {
      case '100':
      case 'ultralight':
        textStyle.fontFamily = selectedFontFamilies.hairline;
        break;
      case '200':
      case 'thin':
        textStyle.fontFamily = selectedFontFamilies.thin;
        break;
      case '300':
      case 'light':
        textStyle.fontFamily = selectedFontFamilies.light;
        break;
      case '400':
      case 'normal':
        textStyle.fontFamily = selectedFontFamilies.regular;
        break;
      case '500':
      case 'medium':
        textStyle.fontFamily = selectedFontFamilies.medium;
        break;
      case '600':
      case 'semibold':
        textStyle.fontFamily = selectedFontFamilies.semibold;
        break;
      case '700':
      case 'bold':
        textStyle.fontFamily = selectedFontFamilies.bold;
        break;
      case '800':
      case 'heavy':
        // Map 800 to bold as you don't have a heavier font
        textStyle.fontFamily = selectedFontFamilies.bold;
        break;
      case '900':
        // Assuming 'bold' can be used as a fallback for very heavy weights
        textStyle.fontFamily = selectedFontFamilies.bold;
        break;
      default:
        textStyle.fontFamily = selectedFontFamilies.regular;
        break;
    }
  }

  // Apply other styles
  if (color) textStyle.color = color;
  if (fontSize) textStyle.fontSize = fontSize;

  const combinedStyle = StyleSheet.flatten([textStyle, style]);

  return (
    <RNText style={combinedStyle} {...rest}>
      {children}
    </RNText>
  );
};

export default CustomText;
