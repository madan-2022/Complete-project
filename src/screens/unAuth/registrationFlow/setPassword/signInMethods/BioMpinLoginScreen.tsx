import React, { useState } from 'react'
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import CustomText from '../../../../../components/CustomText'
import LinearGradient from 'react-native-linear-gradient'
import { DimensionConstants } from '../../../../../constants/DimensionConstants'
import { ImageConstants } from '../../../../../constants/ImageConstants'
import { useSelector } from 'react-redux'
import { RootState } from '../../../../../redux/Store'
import { ColorConstants } from '../../../../../constants/ColorConstants'
import ReactNativeBiometrics from 'react-native-biometrics'
import Spacing from '../../../../../components/Spacing'
import CustomButton from '../../../../../components/CustomButton'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../../../../../navigation/types'
import { useNavigation } from '@react-navigation/native'
import api from '../../registerService';
import UnAuthHeader from '../../unAuthHeader'
import { t } from 'i18next'


type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'BioMpinConfirmScreen'>;
const BioMpinLoginScreen = () => {
     const registerData = useSelector((state: RootState) => state.registration);
  
    const { createAccount } = registerData;
      const rnBiometrics = new ReactNativeBiometrics();
    
  const theme = useSelector((state: RootState) => state.theme.theme) as ThemeType;
  const styles = createStyles(theme);
  const [pin, setPin] = useState('');


    const handleDelete = () => {
    setPin(prev => prev.slice(0, -1));
  };


  const navigation = useNavigation<any>();
  const handdleNext =()=>{
    navigation.navigate('BioMpinConfirmScreen',{
      pin:pin
    });
  }

      const renderPinDots = () => (
        <View style={styles.dotsContainer}>
          {[...Array(6)].map((_, i) => {
            const isFilled = i < pin.length;
            return (
              <View key={i} style={styles.dotWrapper}>
                {isFilled ? (
                  <LinearGradient
                    colors={['#F8B237', '#D71F34']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.filledDot}
                  />
                ) : (
                  <View style={styles.emptyDot} />
                )}
              </View>
            );
          })}
        </View>
      );
      const numberKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', ''];

  const [showBlur, setShowBlur] = useState(false); // Simulated blur flag

        const handleFaceId = async () => {
          try {
            setShowBlur(true);
            const { available, biometryType } = await rnBiometrics.isSensorAvailable();
      
            if (available && biometryType) {
              await handleBiometricVerification();
            } else {
              Alert.alert("No Biometric found");
            }
          } catch (error: any) {
            Alert.alert('Error', `An error occurred while checking biometrics: ${error.message}`);
          } finally {
            setShowBlur(false);
          }
        };
      
        const handleBiometricVerification = async () => {
          try {
            const { success } = await rnBiometrics.simplePrompt({
              promptMessage: 'Confirm your identity',
            });
      
            if (success) {
              CheckBiometricVerification();

            } else {
              Alert.alert('Cancelled', 'User cancelled the biometric prompt');
            }
          } catch (error: any) {
            Alert.alert('Error', `An error occurred: ${error.message}`);
          }
        };

  const handleKeyPress = (digit: string) => {
    if (pin.length < 6) {
      setPin(prev => prev + digit);
    }
  };


   const CheckBiometricVerification = async () => {
      const payload = {
        transactionId: createAccount?.TransactionID,
      };
  
      try {
        const response = await api.setBioMetric(payload);
        const resJson = response.data;
        // navigation.navigate('SetPassword');
      } catch (error) {
        console.error('OTP Verification Error:', error);
      }
    };

  return (
   <View>
         <UnAuthHeader title={t('bio-mpin.setPasscode')} isBack  />

         <Spacing height={DimensionConstants.eighty}/>
         <CustomText style={{textAlign:'center'}}>{t("bio-mpin.enterSixDigitPasscode")}</CustomText>
           {renderPinDots()}

        <View style={{alignItems:'center'}}>
         <View style={styles.numpad}>
           {numberKeys.map((key, index) => {
             if (key === '') {
               return (
                 <TouchableOpacity key={index} style={styles.key} onPress={handleFaceId}>
                   <Image source={ImageConstants.faceId} style={{ height: DimensionConstants.forty, width: DimensionConstants.forty }} />
                 </TouchableOpacity>
               );
             }
             if (key === 'del') {
               return (
                 <TouchableOpacity key={index} style={styles.key} onPress={handleDelete}>
                   <Text style={styles.keyText}>⌫</Text>
                 </TouchableOpacity>
               );
             }
             return (
               <TouchableOpacity key={index} style={styles.key} onPress={() => handleKeyPress(key)}>
                 <Text style={styles.keyText}>{key}</Text>
               </TouchableOpacity>
             );
           })}
         </View>
           <Spacing height={DimensionConstants.forty} />
         <CustomButton onPress={handdleNext} title={t('Common.Next')} style={{width:DimensionConstants.threeHundredEleven ,height:DimensionConstants.fiftyTwo}}/>
        </View>
   </View>
  )
}

export default BioMpinLoginScreen


const createStyles = (theme: typeof ColorConstants) => StyleSheet.create({
  container: {
    flex: DimensionConstants.one,
    backgroundColor: theme.whiteColor,
    paddingHorizontal: DimensionConstants.thirty,
    justifyContent: 'space-between',
    paddingBottom: DimensionConstants.forty,
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.6)', // Light blur feel
    zIndex: 99,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: DimensionConstants.forty,
  },
  logo: {
    height: DimensionConstants.sixty,
    width: DimensionConstants.oneHundredEighty,
  },
  greeting: {
    marginTop: DimensionConstants.twentyFive,
    fontSize: DimensionConstants.twentyTwo,
    fontWeight: '500',
    color: theme.black,
  },
  subtext: {
    marginTop: DimensionConstants.ten,
    color: theme.lightgray,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: DimensionConstants.twenty,
  },
  dotWrapper: {
    marginHorizontal: DimensionConstants.six,
  },
  filledDot: {
    width: DimensionConstants.sixteen,
    height: DimensionConstants.sixteen,
    borderRadius: DimensionConstants.eight,
  },
  emptyDot: {
    width: DimensionConstants.sixteen,
    height: DimensionConstants.sixteen,
    borderRadius: DimensionConstants.eight,
    borderWidth: DimensionConstants.two,
    borderColor: theme.emptydot,
    backgroundColor: 'transparent',
  },
  numpad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: DimensionConstants.ten,
  },
  key: {
    width: DimensionConstants.eighty,
    height: DimensionConstants.eighty,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: DimensionConstants.five,
  },
  keyText: {
    fontSize: DimensionConstants.twentyEight,
    color: theme.black,
  },
  footerText: {
    color: theme.orangeText,
    textAlign: 'center',
    marginTop: DimensionConstants.ten,
    fontSize: DimensionConstants.seventeen,
    fontWeight: '500',
  },
});