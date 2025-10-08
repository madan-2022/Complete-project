import {StyleSheet, Dimensions} from 'react-native';

const {height: screenHeight, width: screenWidth} = Dimensions.get('window');

// Figma reference height is 844
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;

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
    justifyContent: "space-between",
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: wp(10),
    paddingRight: wp(20),
    paddingBottom: hp(75.92),
  },
  skipText: {
    color: '#BD5200',
    fontSize: hp(19),
    fontWeight: 'bold',
  },
  
  image: {
    resizeMode: 'contain',
  },
  slideContainer: {
    width: screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(20),
  },
  textContainer: {
    marginTop: hp(262),
    alignItems: 'center',
  },
  title: {
    color: '#332621',
    fontSize: hp(22),
    fontWeight: 'bold',
    marginBottom: hp(8),
    fontFamily: 'Barlow',
  },
  subtitle: {
    color: '#65554F',
    fontSize: hp(17),
    textAlign: 'center',
    width: wp(250),
    fontFamily: 'Barlow',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: hp(20),
  },
  indicator: {
    height: hp(8),
    width: wp(8),
    backgroundColor: '#F1A100',
    borderRadius: 4,
    marginHorizontal: wp(4),
  },
  activeIndicator: {
    backgroundColor: '#F1A100',
    width: wp(53),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: wp(20),
    marginBottom: hp(20),
  },
  button: {
    flex: 1,
    paddingVertical: hp(12),
    marginHorizontal: wp(8),
    borderRadius: 8,
    alignItems: 'center',
  },
  filledButton: {
    backgroundColor: '#333',
  },
  filledButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#333',
  },
  outlineButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  nextButtonsContainer: {
    marginHorizontal: wp(16),
  },
  staticBackground: {
    position: 'absolute',
    top: hp(276), // Adjust as needed to sit between image and title
    left: '50%',
    transform: [{translateX: -wp(125) / 2}],
    width: wp(125),
    height: hp(219),
    zIndex: 0, // make sure it's behind slide content
    alignSelf: 'center',
  },
languageButtonsContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginHorizontal: wp(16),
 
},

languageButtonWrapper: {
  flex: 1,
  marginHorizontal: wp(4),
},
arstaticBackground:{
    position: 'absolute',
    top: hp(206), // Adjust as needed to sit between image and title
    right: '50%',
    transform: [{translateX: -wp(125) / 2}],
    width: wp(125),
    height: hp(219),
    zIndex: 0, // make sure it's behind slide content
    alignSelf: 'center',
  }

});