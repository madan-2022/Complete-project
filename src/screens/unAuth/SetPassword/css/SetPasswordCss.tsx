import { Platform, StatusBar, Dimensions, StyleSheet } from 'react-native';
 
const { height: screenHeight, width: screenWidth } = Dimensions.get('window');
 
// Reference dimensions (based on Figma)
const hp = (value: number): number => (value / 844) * screenHeight;
const wp = (value: number): number => (value / 390) * screenWidth;
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: wp(16),
  },
 
  // Container inside HeaderImage for positioning logo + icons
  column: {
    marginBottom: hp(80),
  },
  topIcons: {
    
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    marginHorizontal: wp(40),
    
  },

  icon: {
    width: wp(40),
    height: hp(42),
    marginTop: hp(-120),
  },
  
  
  absoluteImage: {
   position: "absolute",
    bottom: hp(-55),
    right: wp(140),
    left: wp(140),
    borderRadius: wp(18),
    height: hp(68),
    alignSelf: "center",
  },
   titleContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
 
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    color: '#333',
    alignSelf: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 20,
    alignSelf: 'center',
  },
 
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  inputPassword: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#000',
  },
   eyeIcon: {
    width: 22,
    height: 22,
    tintColor: '#999', //
  },
  validPassword: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    marginLeft: wp(8),
  },
  rulesContainer: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#2E1B0E',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#2E1B0E',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextDisabled: {
    color: '#6B5121',
  },
});
 
export default styles;