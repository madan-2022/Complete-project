import React, { useEffect, useState } from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import ExpensesComponent from './expenses/expenses';
import LoanApplicationHeader from './loadApplicationHeader';
import CustomButton from '../../../components/CustomButton';
import { useTranslation } from 'react-i18next';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import CustomText from '../../../components/CustomText';
import SimahAuthorizationModal from './SimahAuthorizationModal';
import PersonalInformation from './personalInfo';
import IncomeDetails from './incomeDetails';
import {
  useNavigation,
  useFocusEffect,
  useRoute,
} from '@react-navigation/native';
import { RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import api from './CreateLoanService';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { t } from 'i18next';
import { RootState, store } from '../../../redux/Store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  resetLoanData,
  setOnboardingDetails,
  setPersonalInformation,
} from './createLoanSlice';
import CreateLoanService from './CreateLoanService';
import CustomLoader from '../../../components/CustomLoader';
import { calculateAge, showToast } from '../../../utils/utils';
import CommodityMethod from './commodityMethod';
import SignContract from '../reviewDocument/SignContract';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomCentralModal from '../../../components/CustomCentralModal';

const LoanApplication = () => {
  const route = useRoute();
  const isDraft = route?.params?.isDraft ?? false;

  console.log('isDraft==>', isDraft);

  const navigation = useNavigation();
  // const [step, setStep] = useState(3);
  const [step, setStep] = useState(isDraft ? 3 : 1);
  const [showBackModal, setShowBackModal] = useState(false);
  const [state, setState] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useDispatch();

  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;

  const fetchDupeData = async () => {
    setIsLoading(true);

    try {
      const savedNationalId = await AsyncStorage.getItem('nationalId');

      const userData = await AsyncStorage.getItem('userdetails');
      const updatedUser = await JSON.parse(userData);

      setIsLoading(false);

      dispatch(
        setOnboardingDetails({
          national_id: updatedUser?.national_ID || savedNationalId,
          mobile_number: updatedUser?.contactNo,
          date_of_birth: updatedUser?.hijri_Dob,
          language: 'en',
          productCode: '',
          requestedLoanAmount: 0,
          tenure: '',
        }),
      );

      const updatedState: any =
        store.getState().createLoan.loanData.personal_information;

      const updatedDetails = {
        ...updatedState,
        national_id: savedNationalId,
        full_name: updatedUser?.firstName + ' ' + updatedUser?.lastName,
        age: calculateAge(updatedUser?.dob),
      };

      dispatch(setPersonalInformation({ ...updatedDetails }));
    } catch (err) {
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (step < 5) {
      setStep(step => step + 1);
    }
  };

  const handleBack = () => {
    if (step === 3) {
      setShowBackModal(true); // Show modal only on IncomeDetails step
    } else if (step ===1) {
      navigation.goBack();
    }
    else {
      setStep(step => step - 1);
    }
  };

  const renderStepContent = step => {
    switch (step) {
      case 1:
        return (
          <PersonalInformation
            setState={setState}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 2:
        return (
          <ExpensesComponent
            state={state}
            handleNext={handleNext}
            handleBack={handleBack}
          />
        );
      case 3:
        return (
          <IncomeDetails handleBack={handleBack} setIsLoading={setIsLoading} />
        );

      case 4:
        return <SignContract handleBack={handleBack} />;

      case 5:
        return <CommodityMethod handleBack={handleBack} />;

      default:
        return null;
    }
  };

  useEffect(() => {
    fetchDupeData();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        {isLoading && <CustomLoader />}
        <LoanApplicationHeader
          setStep={setStep}
          currentStep={step}
          totalSteps={6}
          isBackModal = {true}
        />
        <CustomCentralModal
          visible={showBackModal}
          onCancel={() => setShowBackModal(false)}
          onConfirm={() => {
            setShowBackModal(false);
            navigation.navigate('Dashboard' as never);
          }}
        />
        {/* 
      <ScrollView
        style={styles.scrollable}
        contentContainerStyle={styles.scrollContent}
      > */}
        <View style={{ flex: 1 }}>{renderStepContent(step)}</View>
        {/* </ScrollView> */}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollable: {
    paddingHorizontal: DimensionConstants.sixteen,
    paddingBottom: DimensionConstants.sixteen,
    paddingTop: DimensionConstants.sixteen,
  },
  footer: {
    flexDirection: 'row',
    padding: DimensionConstants.sixteen,
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  button: {
    flex: 1,
    paddingVertical: DimensionConstants.twelve,
    marginHorizontal: DimensionConstants.four,
    borderRadius: DimensionConstants.twentyFour,
    alignItems: 'center',
  },
  cancel: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
  },

  buttonCustomTextCancel: {
    color: 'black',
    fontWeight: '600',
  },
  buttonCustomTextContinue: {
    color: 'white',
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: DimensionConstants.fortyEight, // adjust to match footer height
  },
});

export default LoanApplication;
