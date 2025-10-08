import * as React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoanApplication from '../screens/auth/LoanApplicationFlow';
import LoanApplicationFailure from '../screens/auth/LoanApplicationFlow/loanApplicationFailure';
import IncomeDetails from '../screens/auth/LoanApplicationFlow/incomeDetails';
import AdditionalDocument from '../screens/auth/LoanApplicationFlow/additionalDocument';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/Store';
import { setIntro, setNationaId } from '../redux/LoginSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import SplashScreen from '../screens/unAuth/SplashScreen';
import SelectLanguage from '../screens/unAuth/SelectLanguage';
import OnBoarding from '../screens/unAuth/OnBoarding';
import SignIn from '../screens/unAuth/SignIn';
import TermsAndConditions from '../screens/unAuth/termsAndConditions';
import BioMpinLoginScreen from '../screens/unAuth/registrationFlow/setPassword/signInMethods/BioMpinLoginScreen';
import BioMpinConfirmScreen from '../screens/unAuth/registrationFlow/setPassword/signInMethods/BioMpinConfirmScreen';
import ChangeMobile from '../screens/unAuth/changeMobile';
import ChangeMobileOTP from '../screens/unAuth/changeMobile/ChangeMobileOTP';
import createAccount from '../screens/unAuth/createAccount';
import MpinLogin from '../screens/unAuth/MpinLogin';
import OTPScreen from '../screens/unAuth/registrationFlow/setPassword/signInMethods/OTPScreen';
import setPassword from '../screens/unAuth/registrationFlow/setPassword';
import IVRCallOTP from '../screens/unAuth/SignIn/DeviceRegistration/IVRCallOTP';
import PasswordReset from '../screens/unAuth/forgotPassword/PasswordReset';
import CustomResponseScreen from '../components/CustomResponseScreen/CustomResponseScreen';
import Dashboard from '../screens/auth/Dashboard';

import financialEligibility from '../screens/auth/LoanApplicationFlow/incomeDetails/ApplicationReview/financialEligibility';
import ApplicationReview from '../screens/auth/LoanApplicationFlow/incomeDetails/ApplicationReview/applicationReview';
import Support from '../screens/unAuth/registrationFlow/support/support';
import FAQScreen from '../screens/unAuth/registrationFlow/FAQ/FAQ/FAQScreen';
// import ResetPasswordOTPScreen from '../screens/unAuth/forgotPassword/ResetPasswordOTPScreen';
import TailorOffer from '../screens/auth/OfferFlow/TailorOffer';
import UserQualifies from '../screens/auth/OfferFlow/UserQualifies';
import ViewOffer from '../screens/auth/OfferFlow/ViewOffer';
import DocumentView from '../screens/auth/reviewDocument/SignContract';
import SignContract from '../screens/auth/reviewDocument/SignContract';
import PromissoryNote from '../screens/auth/reviewDocument/promissoryNote';
import PersonalInformation from '../screens/auth/LoanApplicationFlow/personalInfo';
import DigitalContract from '../screens/auth/reviewDocument/DigitalContract';
import ResetPasswordOTPScreen from '../screens/unAuth/forgotPassword/ResetPasswordOTPScreen';
import VpnConnectionScreen from '../screens/unAuth/VpnDetected';

const Stack = createNativeStackNavigator();

const MainNavigation: React.FC = () => {
  const dispatch = useDispatch();

  const { nationalId, intro } = useSelector(
    (state: RootState) => state.loginSlice,
  );

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAppState = async () => {
      try {
        const introCompleted = await AsyncStorage.getItem('introCompleted');
        const savedNationalId = await AsyncStorage.getItem('nationalId');

        if (introCompleted === 'true') {
          dispatch(setIntro(true));
        }

        if (savedNationalId) {
          dispatch(setNationaId(savedNationalId));
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error loading app state:', error);
        setIsLoading(false);
      }
    };

    loadAppState();
  }, []);

  if (isLoading) {
    return null; // Or your loading component
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!intro ? (
          // Onboarding Flow
          <>
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="VpnConnectionScreen" component={VpnConnectionScreen} />
            <Stack.Screen name="SelectLanguage" component={SelectLanguage} />
            <Stack.Screen name="OnBoarding" component={OnBoarding} />
            {/* <Stack.Screen name="VpnConnectionScreen" component={VpnConnectionScreen} /> */}

          </>
        ) : (
          // Main App Flow
          <>
          
            {/* <Stack.Screen name="PersonalInformation" component={PersonalInformation} /> */}

            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="VpnConnectionScreen" component={VpnConnectionScreen} />

            <Stack.Screen name="SignIn" component={SignIn} />
            <Stack.Screen name="createAccount" component={createAccount} />
            <Stack.Screen name="Dashboard" component={Dashboard} />

            <Stack.Screen
              name="AdditionalDocument"
              component={AdditionalDocument}
            />

            <Stack.Screen name="IncomeDetails" component={IncomeDetails} />

            <Stack.Screen name="SetPassword" component={setPassword} />

            <Stack.Screen
              name="financialEligibility"
              component={financialEligibility}
            />
            <Stack.Screen
              name="ApplicationReview"
              component={ApplicationReview}
            />
            <Stack.Screen name="FAQScreen" component={FAQScreen} />

            <Stack.Screen name="Support" component={Support} />

            <Stack.Screen
              name="BioMpinLoginScreen"
              component={BioMpinLoginScreen}
            />
            <Stack.Screen
              name="BioMpinConfirmScreen"
              component={BioMpinConfirmScreen}
            />
            <Stack.Screen
              name="ResetPasswordOTPScreen"
              component={ResetPasswordOTPScreen}
            />
            <Stack.Screen name="ChangeMobile" component={ChangeMobile} />
            <Stack.Screen name="ChangeMobileOTP" component={ChangeMobileOTP} />
            <Stack.Screen name="MpinLogin" component={MpinLogin} />
            <Stack.Screen name="OTPScreen" component={OTPScreen} />
            <Stack.Screen name="IVRCallOTP" component={IVRCallOTP} />
            <Stack.Screen name="PasswordReset" component={PasswordReset} />
            <Stack.Screen name="LoanApplication" component={LoanApplication} />
            {/* <Stack.Screen
              name="LoanApplicationFailure"
              component={LoanApplicationFailure}
            /> */}
            <Stack.Screen
              name="TermsAndConditions"
              component={TermsAndConditions}
            />
            <Stack.Screen
              name="CustomResponseScreen"
              component={CustomResponseScreen}
            />
            {/* <Stack.Screen
              name="AdditionalDocument"
              component={AdditionalDocument}
            /> */}
            <Stack.Screen name="UserQualifies" component={UserQualifies} />
            <Stack.Screen name="TailorOffer" component={TailorOffer} />
            <Stack.Screen name="ViewOffer" component={ViewOffer} />
            <Stack.Screen name="SignContract" component={SignContract} />
            <Stack.Screen name="PromissoryNote" component={PromissoryNote} />
            <Stack.Screen name="DigitalContract" component={DigitalContract} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default MainNavigation;
