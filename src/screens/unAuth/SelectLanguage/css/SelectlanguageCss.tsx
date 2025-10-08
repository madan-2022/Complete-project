// styles/Selectlanguage.tsx or Selectlanguage.styles.ts
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { StyleSheet, Dimensions } from 'react-native';

const { height, width } = Dimensions.get('window');

const styles = StyleSheet.create({
  scrollView: {
    borderRadius: 16,
    flexGrow: 1,
    position: 'relative',
  },
  container: {
    flex: 1,
    paddingBottom: height * (26 / 844),
    minHeight: height,
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    position: 'relative',
  },

  introTextContainer: {
    alignItems: 'center',
    width: '83%',
  },

  headingArabic: {
    // color: '#65554F',
    // fontSize: 20,
    // fontWeight: 'bold' as const,
    marginBottom: height * (12 / 844),
    textAlign: 'center' as const,
  },

  headingEnglish: {
    color: '#65554F',
    // fontSize: 20,
    // fontWeight: 'bold' as const,
    // textAlign: 'center' as const,
  },

  languagePrompt: {
    alignItems: 'center',
    // marginBottom: -20,
  },

  languageLabelArabic: {
    color: '#65554F',
    // fontSize: 14,
    // fontWeight: 'bold' as const,
    marginBottom: height * (8 / 844),
    textAlign: 'center' as const,
  },

  languageLabelEnglish: {
    color: '#65554F',
    // fontSize: 14,
    // fontWeight: 'bold' as const,
    textAlign: 'center' as const,
  },

  introSection: {
    alignItems: 'center',
    marginBottom: height * (212 / 844),
    marginTop: height * (145.08 / 844),
  },

  languageButtonsContainer: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  buttonStyle: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonGap: {
    width: width * (9 / 390),
  },
    introImage: {
    width: DimensionConstants.oneHundredTwenty,
    height: DimensionConstants.oneHundredTwenty,
    marginBottom: DimensionConstants.sixteen,
    alignSelf: "center" as const,
  },
});

export default styles;
