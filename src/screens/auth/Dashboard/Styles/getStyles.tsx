import { StyleSheet } from 'react-native';
import { ColorConstants } from '../../../../constants/ColorConstants';
import {
  DimensionConstants,
  PercentageConstants,
  width,
} from '../../../../constants/DimensionConstants';

export const getStyles = (theme: any) =>
  StyleSheet.create({
    root: {
      flex: 1,
      marginVertical: DimensionConstants.twenty,
      backgroundColor: 'transparent',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 4,
    },
    card: {
      borderTopRightRadius: DimensionConstants.twenty,
      borderTopLeftRadius: DimensionConstants?.twenty,
      backgroundColor: theme.whiteColor,
      paddingVertical: DimensionConstants.twenty,
      paddingHorizontal: DimensionConstants?.fifteen,
    },

    headerRow: { flexDirection: 'row' },
   
    headerTextBlock: {
      marginBottom: DimensionConstants.twentyFive,
      width: width / 2.3,
    },
    subtitle: { flexWrap: 'wrap', marginTop: DimensionConstants.ten },
    calculatorWrapper: {
      position: 'absolute',
      left: width / 3.5 + DimensionConstants.ten,
    },

    formBox: {
      borderRadius: DimensionConstants.twenty,
      borderWidth: 0.5,
      borderColor: theme.borderColor,
    },

    divider: { height: 0.9, backgroundColor: theme.borderColor },
    toggleSpacer: { marginVertical: 7 },
    resultSection: {
      marginTop: DimensionConstants?.twenty,
    },

    calcRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      //   marginBottom: 10,
    },
    resetText: {
      flex: 1,
      color: ColorConstants.progressOrange,
      marginLeft: DimensionConstants?.ten,
    },
    calcButton: {
      width: '60%',
    },

    amount: {
      alignSelf: 'center',
      fontWeight: '700',
    },

    resultRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: DimensionConstants.five,
    },

    resultDivider: {
      marginVertical: 10,
      height: 0.9,
      backgroundColor: theme.borderColor,
    },

    applyNow: {
      textAlign: 'center',
      marginVertical: DimensionConstants.ten,
      marginRight: DimensionConstants?.ten,
    },

    infoRow: {
      flexDirection: 'row',
      marginVertical: DimensionConstants.ten,
      marginHorizontal: 10,
    },
    infoText: {
      marginLeft: DimensionConstants.ten,
      lineHeight: 17,
    },
    toggleButton: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: DimensionConstants.twenty,
    },
    toggleButtonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    container: {
      flex: DimensionConstants.one,
      backgroundColor: ColorConstants.dividerGray,
      marginBottom: DimensionConstants.fifty,
    },
    innerWrapper: {
      flex: 1,
    },
    headerBg: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,

      backgroundColor: ColorConstants.white,
      borderBottomLeftRadius: DimensionConstants.thirty,
      borderBottomRightRadius: DimensionConstants.thirty,
      zIndex: 0,
    },
    greetingText: {
      marginBottom: DimensionConstants.ten,
      marginLeft: DimensionConstants.ten,
      fontWeight: '400',
    },
    marginTopTen: {
      marginTop: DimensionConstants.ten,
    },

    redBox: {
      //   backgroundColor: ColorConstants.red,
      paddingTop: DimensionConstants.four,
      borderRadius: DimensionConstants.twenty,
    },
    whiteCard: {
      backgroundColor: ColorConstants.white,
      borderRadius: DimensionConstants.seventeen,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: DimensionConstants.ten,
      paddingBottom: DimensionConstants.ten,
      paddingRight: DimensionConstants.ten,
    },
    cardLeft: {
      flex: 2,
    },
    titleText: {
      fontWeight: '700',
      color: ColorConstants.black,
      paddingVertical: DimensionConstants.ten,
      paddingLeft: DimensionConstants.ten,
      lineHeight: DimensionConstants.twentyFour,
    },
    subtitleText: {
      fontWeight: '400',
      color: ColorConstants.gray,
      paddingLeft: DimensionConstants.ten,
      lineHeight: DimensionConstants.eighteen,
    },
    buttonWrapper: {
      paddingHorizontal: DimensionConstants.ten,
      marginVertical: 10,
    },
    buttonRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    buttonText: {
      color: ColorConstants.white,
      marginRight: DimensionConstants?.ten,
    },
    arrowIcon: {
      marginLeft: DimensionConstants.five,
    },
    imageWrapper: {
      flex: DimensionConstants.one,
      alignItems: 'flex-end',
      paddingRight: DimensionConstants.ten,
      overflow: 'hidden',
    },
    optionContainer: {
      paddingVertical: DimensionConstants.fourteen,
      paddingHorizontal: DimensionConstants.ten,
      borderBottomWidth: DimensionConstants.one,
      borderBottomColor: ColorConstants.dividerGray,
    },
    selectedOption: {
      backgroundColor: ColorConstants.lightwhite,
    },
    unselectedOption: {
      backgroundColor: ColorConstants.iconWithoutSelect,
    },
    banner: {
      paddingTop: 4,
      borderRadius: 20,
      backgroundColor: 'transparent',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
    badge: {
      borderRadius: DimensionConstants.twenty,
      paddingHorizontal: DimensionConstants.ten,
      paddingVertical: DimensionConstants.five,
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: DimensionConstants.ten,
    },

    shadow: {
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
  });
