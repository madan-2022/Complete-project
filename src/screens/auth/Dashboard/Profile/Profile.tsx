import { Text, View, Alert } from 'react-native';
import React, { useState } from 'react';
import CustomButton from '../../../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomLoader from '../../../../components/CustomLoader'; // Assuming you have this component
import rnBiometrics from 'react-native-biometrics'; // Import biometrics
import { t } from 'i18next'; // Import translation
import registerService from '../../../unAuth/registrationFlow/registerService'; // Import your service
import { showToast } from '../../../../utils/utils';

const Profile = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);

  const [nationalId, setNationalId] = useState({
    nationalId: '',
    mpinEnabled: false,
    biometricEnabled: false,
  });



  const fetchPreferences = async () => {
    setIsLoading(true);
    try {
      // const id = await AsyncStorage.getItem('nationalId');
      const userData = await AsyncStorage.getItem('userdetails');
      const updatedUser = await JSON.parse(userData);
      
      const result = await registerService.getPreferences(Number(updatedUser?.national_ID));

      setNationalId(result?.data);

      if (result?.data?.mpinEnabled) {
        setIsLoading(false);
        navigation.navigate('MpinLogin');

      } else if (result?.data?.biometricEnabled) {
        setIsLoading(false);
        navigation.navigate('SignIn');
      } else {
        // No preferences enabled, go to SignIn
        setIsLoading(false);
        navigation.navigate('SignIn');
      }
    } catch (err) {
      const errorMsg =
        err?.response?.data?.message ||
        'Something went wrong, please try again later';
      showToast(errorMsg, 'error');

      console.log('Error fetching preferences:', errorMsg);
      setIsLoading(false);
      navigation.navigate('SignIn');
    }
  };

  const submitLogout = async () => {
    try {
      setIsLoading(true);

      setTimeout(() => {
        fetchPreferences();
      }, 500);
    } catch (err) {
      console.log('Logout error:', err);
      setIsLoading(false);
      navigation.navigate('SignIn');
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Index Profile</Text>
      <View style={{ flex: 1 }} />
      <CustomButton
        onPress={() => submitLogout()}
        title={isLoading ? 'Logging out...' : 'Log Out'}
        style={{
          marginBottom: 50,
          opacity: isLoading ? 0.6 : 1, // Visual feedback when loading
        }}
        disabled={isLoading} // Disable button while loading
      />

      {isLoading && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <CustomLoader />
        </View>
      )}
    </View>
  );
};

export default Profile;
