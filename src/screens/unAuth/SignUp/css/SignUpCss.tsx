import {StyleSheet} from 'react-native';
import {Platform, StatusBar, Dimensions} from 'react-native';

const {height: screenHeight, width: screenWidth} = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenHeight;

export const styles = StyleSheet.create({
  scrollView: {
    borderRadius: 16,
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingBottom: hp(26),
    minHeight: screenHeight,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
  },
  headerTopRow: {
    flexDirection: 'row',
    maxWidth: screenWidth,
    alignItems: 'center',
    paddingBottom: hp(75.92),
    justifyContent: 'flex-start',
  },

  arrowImage: {
    width: wp(32),
    height: hp(24),
  },
  queryImage: {
    width: wp(42),
    height: hp(42),
  },
  languageImage: {
    width: wp(43),
    height: hp(40),
  },
  title: {
    color: '#332621',
    fontSize: hp(22),
    textAlign: 'center',
    flex: 1,
    fontFamily: 'Barlow',
  },
  formContainer: {
    marginTop: hp(-38.92),
    marginBottom: hp(20)
  },
  textInputNationalID: {
    color: '#4D4D4D',
    fontSize: hp(16),
    borderColor: '#CCCCCC',
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: hp(20.5),
    paddingLeft: wp(10),
    backgroundColor: '#FFFFFF',
  },
  nationalIdRow: {
    marginBottom: hp(12),
    marginHorizontal: wp(20),
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(12),
    marginHorizontal: wp(20),
  },
  phoneCode: {
    backgroundColor: '#F9F9F9',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    paddingVertical: hp(20.5),
    paddingHorizontal: wp(12),
  },
  phoneCodeText: {
    color: '#999999',
    fontSize: hp(16),
  },
  phoneInput: {
    color: '#4D4D4D',
    fontSize: hp(16),
    flex: 1,
    borderColor: '#CCCCCC',
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderLeftWidth: 0,
    paddingVertical: hp(20.5),
    paddingLeft: wp(10),
    backgroundColor: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(12),
    marginHorizontal: wp(20),
  },
  iconContainer: {
    backgroundColor: '#F9F9F9',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    paddingVertical: hp(20),
    paddingHorizontal: wp(9),
    justifyContent: 'center',
    alignItems: 'center',
    // height: hp(62), // Match input height
  },
  inputIcon: {
    width: wp(24),
    height: hp(24),
  },
  emailInput: {
    color: '#4D4D4D',
    fontSize: hp(16),
    flex: 1,
    borderColor: '#CCCCCC',
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderLeftWidth: 0,
    paddingVertical: hp(20.5),
    paddingLeft: wp(10),
    backgroundColor: '#FFFFFF',
  },
  termsContainer: {
    marginHorizontal: wp(20),
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(12),
  },
  checkbox: {
    width: hp(20),
    height: hp(20),
    borderWidth: 2,
    borderColor: '#CCCCCC',
    borderRadius: 4,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#FF8C00',
    borderColor: '#FF8C00',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: hp(14),
    color: '#333333',
    flex: 1,
    lineHeight: 20,
  },
  viewDetailsText: {
    color: '#FF8C00',
    fontSize: hp(14),
    fontWeight: '600',
  },
  detailsContainer: {
    marginTop: hp(12),
    paddingLeft: 32,
  },
  detailText: {
    fontSize: hp(14),
    color: '#333333',
    flex: 1,
    lineHeight: 20,
    marginBottom: 8,
  },
  linkText: {
    color: '#FF8C00',
    textDecorationLine: 'underline',
  },

  nextButtonsContainer: {
    marginHorizontal: wp(16),
    marginBottom: hp(12),
  },
  signInContainer: {
    alignItems: 'center',
  },
  signInText: {
    fontSize: hp(14),
    color: '#333333',
  },
  signInLink: {
    color: '#FF8C00',
    fontWeight: '600',
  },
  errorText: {
  color: '#FF0000',
  fontSize: 12,
  marginTop: 4,
  marginLeft: 5,
  fontWeight: '400',
},
  
});
