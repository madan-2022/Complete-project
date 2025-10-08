import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View, Pressable, Dimensions, SafeAreaView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';

import { RootState } from '../../../../redux/Store';
import CustomText from '../../../../components/CustomText';
import globalStyle from '../../../../components/globalStyle';
import { getStyles } from '../Styles/getStyles';
import { ColorConstants } from '../../../../constants/ColorConstants';
import {
  DimensionConstants,
  height,
} from '../../../../constants/DimensionConstants';
import CustomHeader from '../CustomHeader';
import { t } from 'i18next';
import TickIcon from '../../../../assets/icons/TickIcon';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import RightSideArrow from '../../../../assets/icons/RightSideArrow';
import TopUpBanner from '../TopUpFinance/TopUpFinance';
import FinanceCalculatorCard from '../FinanceCalculator/FinanceCalculator';
import { ImageConstants } from '../../../../constants/ImageConstants';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { customMdnOption } from '../../../../utils/customMdnOption';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RegisterModalStatus from '../../../unAuth/registrationFlow/registerModalStatus';
import { getCurrencyIcon, showToast } from '../../../../utils/utils';
import CustomButton from '../../../../components/CustomButton';
import { extractKeyVal } from '../../../../utils/utils';
import CreateLoanService from '../../LoanApplicationFlow/CreateLoanService';
import CustomLoader from '../../../../components/CustomLoader';
import {
  setApplicatinData,
  setApplicationDetails,
  setEmploymentDetails,
} from '../../LoanApplicationFlow/createLoanSlice';

type FormValues = {
  monthlyIncome: string;
  Sector: string;
  age: number;
  tenure: number;
  isSaudiNational: boolean;
  hasLoanObligations: boolean;
  allMonthlyInstallments: string;
  CreditCardLimit: string;
  motageObligations: boolean;
  homeFinanceObligation: string;
  mortgageSubsidy: boolean;
  amount: number;
};

const Home: React.FC = () => {
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [personalData, setPersonalData] = useState({});
  const [loginvisible, setLoginVisible] = useState(false);
  const [applicationStatus, setApplicatinStatus] = useState({});

  const [activeStatusModal, setActiveStatusModal] = useState('');

  const theme = useSelector((s: RootState) => s.theme.theme);
  const styles = useMemo(() => getStyles(theme), [theme]);

  const [showSectorModal, setShowSectorModal] = useState(false);
  const [showCantApplyModal, setShowCantApplyModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState('cantApply');

  const mdmPayload = useSelector((state: any) => state.mdm);
  const sectionoptions = customMdnOption('employmentSector', mdmPayload, 'en');

  const navigation = useNavigation();

  const { control, watch, setValue, reset } = useForm<FormValues>({
    defaultValues: {
      monthlyIncome: '',
      Sector: '',
      age: 0,
      tenure: 6,
      isSaudiNational: false,
      hasLoanObligations: false,
      allMonthlyInstallments: '',
      CreditCardLimit: '',
      motageObligations: false,
      homeFinanceObligation: '',
      mortgageSubsidy: false,
      amount: 5000,
    },
    mode: 'onChange',
    // resolver: yupResolver(schema),
  });

  const resetValues = () => reset(undefined);

  const form = watch();

  const getUserDetails = async () => {
    try {
      const userData = await AsyncStorage.getItem('userdetails');

      const updatedUser = await JSON.parse(userData);
      setPersonalData(updatedUser);
    } catch (err) {
      console.log('hello');
    }
  };

  const getGreeting = () => {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
      return t('Common.GoodMorning');
    } else if (currentHour < 17) {
      return t('Common.GoodAfternoon');
    } else {
      return t('Common.GoodEvening');
    }
  };

  const fetchWorkItemStatus = async () => {
    setIsLoading(true);
    const userData = await AsyncStorage.getItem('userdetails');
    const updatedUser = await JSON.parse(userData);

    const payload = {
      channelId: '',
      transactionID: '',
      language: '',
      apiName: 'fetchStatus',
      request: {
        nationalId: updatedUser?.national_ID,
      },
    };

    try {
      const result = await CreateLoanService.fetchWorkItemStatus(payload);
      console.log(
        'Response from fetch Work Item Status:',
        result?.data?.response?.response,
      );
      const response = result?.data?.response?.response?.stageInfo;

      await fetchApplicationDetails(response?.applicationNo);

      await dispatch(setApplicationDetails(response?.applicationNo));

      setIsLoading(false);
      setApplicatinStatus(response);
    } catch (err) {
      console.log('Error in fetch wi status', err?.response?.data);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchApplicationDetails = async arg => {
    const payloads = {
      channelId: '',
      transactionID: '',
      language: '',
      apiName: 'fetchProcessData',
      request: {
        applicationNo: arg,
      },
    };

    try {
      const result = await CreateLoanService.fetchWorkItem(payloads);
      console.log('From Fetch Work Item parent.:', result);
      const updatedResponse = await result?.data?.response;

      console.log('From Fetch Work Item :', updatedResponse);

      const userData = await AsyncStorage.getItem('userdetails');
      console.log('From userData thing :', userData);
      const updatedUser = await JSON.parse(userData);
      console.log('From userData thing after parse :', updatedUser);
      const payload = {
        onboarding: {
          national_id: updatedResponse?.stageInfo?.national_id,
          mobile_number: updatedUser?.contact,
          date_of_birth: updatedUser?.hijri_Dob,
          language: '',
        },
        personal_information: {
          age: updatedResponse?.customerInfo?.age,
          occupation: updatedResponse?.customerInfo?.occupation,
          rank: updatedResponse?.customerInfo?.rank,
          national_id: updatedResponse?.customerInfo?.national_id,
          full_name: updatedResponse?.customerInfo?.full_name,
          marital_status: updatedResponse?.customerInfo?.marital_status,
          purpose_of_loan: updatedResponse?.customerInfo?.purpose_of_loan,
          home_type: updatedResponse?.customerInfo?.home_type,
          political_exposed: updatedResponse?.customerInfo?.political_exposed,
          // ✅ CORRECTED: Map API fields to your payload field names
          no_of_dependenet_in_private_school:
            updatedResponse?.customerInfo?.no_of_dependents_in_private_school,
          no_of_dependenet_in_public_school:
            updatedResponse?.customerInfo?.no_of_dependents_in_public_school,
          work_status: updatedResponse?.customerInfo?.work_status,
          // ✅ CORRECTED: employment_sector -> employeement_sector
          employeement_sector: updatedResponse?.customerInfo?.employment_sector,
        },
        expense_details: {
          food: updatedResponse?.expenseInfo?.food,
          education: updatedResponse?.expenseInfo?.education,
          housing: updatedResponse?.expenseInfo?.housing,
          transportation: updatedResponse?.expenseInfo?.transportation,
          communication: updatedResponse?.expenseInfo?.communication,
          utilities: updatedResponse?.expenseInfo?.utilities,
          total_expenses: updatedResponse?.expenseInfo?.total_expenses,
          healthcare_and_insurance:
            updatedResponse?.expenseInfo?.healthcare_and_insurance,
          domestic_worker_wages:
            updatedResponse?.expenseInfo?.domestic_worker_wages,
          other_expenses: updatedResponse?.expenseInfo?.other_expenses,
        },
        review_financial_decision: {
          requested_personal_finance_amount:
            updatedResponse?.review_financial_decision
              ?.requested_personal_finance_amount,
          profit_rate: updatedResponse?.review_financial_decision?.profit_rate,
          total_contract_amount:
            updatedResponse?.review_financial_decision?.total_contract_amount,
          finance_tenure:
            updatedResponse?.review_financial_decision?.finance_tenure,
          monthly_payment:
            updatedResponse?.review_financial_decision?.monthly_payment,
          apr: updatedResponse?.review_financial_decision?.apr,
          first_installment_date:
            updatedResponse?.review_financial_decision?.first_installment_date,
          administrative_fee_vat:
            updatedResponse?.review_financial_decision?.administrative_fee_vat,
        },
        financeEligibility: {
          tenure: updatedResponse?.financeEligibility?.tenure,
          maximum_eligibility_amount:
            updatedResponse?.financeEligibility?.maximum_eligibility_amount,
          maximum_eligibility_installment:
            updatedResponse?.financeEligibility
              ?.maximum_eligibility_installment,
          requested_amount:
            updatedResponse?.financeEligibility?.requested_amount,
          profit_rate: updatedResponse?.financeEligibility?.profit_rate,
          total_contract_amount:
            updatedResponse?.financeEligibility?.total_contract_amount,
          monthly_payment: updatedResponse?.financeEligibility?.monthly_payment,
          first_installment_date:
            updatedResponse?.financeEligibility?.first_installment_date,
        },
        commodityDetails: {
          commodity_option: updatedResponse?.commodityDetails?.commodity_option,
          value_of_commodity:
            updatedResponse?.commodityDetails?.value_of_commodity,
        },
        summaryScreen: {
          requested_amount: updatedResponse?.summaryScreen?.requested_amount,
          profit_rate: updatedResponse?.summaryScreen?.profit_rate,
          total_repayable: updatedResponse?.summaryScreen?.total_repayable,
          administrative_fee_vat:
            updatedResponse?.summaryScreen?.administrative_fee_vat,
          finance_tenure: updatedResponse?.summaryScreen?.finance_tenure,
          monthly_payment: updatedResponse?.summaryScreen?.monthly_payment,
          first_installment_date:
            updatedResponse?.summaryScreen?.first_installment_date,
        },
      };
      console.log('whatever going...', payload);
      dispatch(setApplicatinData(payload));

      console.log("Hellom dispatched worked")
      

      const employmentData = {
        payMonth: '',
        netSalary: 0,
        fullWage: 0,
        employeeNameEn: '',
        ...updatedResponse?.employmentDetails,
      };

      dispatch(setEmploymentDetails(employmentData));
      
    } catch (err) {
      console.log('Error in fetch wi//application.:', err?.response?.data);
    }
  };
console.log("This is my appl status:", applicationStatus)
  useEffect(() => {
    fetchWorkItemStatus();
    getUserDetails();
  }, []);

  return (
    <View style={styles.container}>
      {isLoading && <CustomLoader />}
      <View style={styles.innerWrapper}>
        <View
          style={[
            styles.headerBg,
            { height: Dimensions.get('window').height * 0.25 },
          ]}
        />
        <CustomHeader />

        <ScrollView>
          <View style={[globalStyle.innerPadding, styles.marginTopTen]}>
            <View>
              <CustomText
                h16
                color={theme?.primaryTextColor}
                h16Style={styles.greetingText}
              >
                {getGreeting()},{' '}
                {personalData?.firstName || personalData?.lastName
                  ? personalData?.firstName + ' ' + personalData?.lastName
                  : 'User'}
              </CustomText>

              <TopUpBanner
                setActiveStatusModal={setActiveStatusModal}
                setIsLoading={setIsLoading}
                // applicationType={''}
                applicationType={applicationStatus?.curr_worstage}
                extraDescription={
                  <>
                    {applicationStatus?.curr_worstage === 'Document Review' && (
                      <CustomText>
                        {`Your application (No. ${applicationStatus?.applicationNo}) is being checked by our team and you will be notified of the result within 48 hours.`}
                      </CustomText>
                    )}
                  </>
                }
              />

<FinanceCalculatorCard  
  watch={watch}
  control={control}
  values={watch()}
  setValue={setValue}
  resetForm={() => reset(undefined)}
  showSectorPicker={() => setShowSectorModal(true)}
  setIsLoading={setIsLoading}
  setActiveStatusModal={setActiveStatusModal}
  styles={styles}
  theme={theme}
  applicationType={applicationStatus?.curr_worstage}// <-- Add this line
  results={{
    apr: '7.63%',
    totalAmount: form.amount.toLocaleString(),
    financeTenure: '30 months',
    monthlyPayment: '347.47',
  }}
/>


              <View style={{ flexDirection: 'row' }}>
                <CustomText
                  h14
                  color={theme?.grayText}
                  onPress={() => console.log('need help')}
                  style={{ marginRight: DimensionConstants?.ten }}
                >
                  {t('dashboard-screen.helpDescription')}
                </CustomText>
                <RightSideArrow color={theme?.borderColor} />
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
      <BottomSheetModal
        visible={showSectorModal}
        onClose={() => setShowSectorModal(false)}
        height={400}
      >
        <CustomText
          h20
          h20Style={{
            textAlign: 'center',
            fontWeight: 'bold',
            marginBottom: DimensionConstants.twenty,
            color: ColorConstants.black,
          }}
        >
          {t('dashboard-screen.selectSector')}
        </CustomText>

        {sectionoptions?.options.map(item => {
          const isSelected = watch('Sector') === item?.label;
          return (
            <Pressable
              key={item?.label}
              onPress={() => {
                setValue('Sector', item?.label);

                setTimeout(() => {
                  setShowSectorModal(false);
                }, 200);
              }}
              style={[
                globalStyle.rowSpaceBetween,
                styles.optionContainer,
                isSelected ? styles.selectedOption : styles.unselectedOption,
              ]}
            >
              <CustomText
                style={{
                  fontSize: DimensionConstants.sixteen,
                  color: isSelected ? ColorConstants.black : '#555',
                }}
              >
                {item?.label}
              </CustomText>

              {isSelected && (
                <TickIcon
                  color="#FF9900"
                  width={DimensionConstants.sixteen}
                  height={DimensionConstants.fourteen}
                />
              )}
            </Pressable>
          );
        })}
      </BottomSheetModal>

      <BottomSheetModal
        visible={loginvisible}
        onClose={() => setLoginVisible(false)}
        height={DimensionConstants.twoHundred}
      >
        <CustomText
          h24
          style={{
            fontWeight: '700',
            color: theme?.primaryTextColor,
            textAlign: 'center',
            margin: DimensionConstants.twelve,
          }}
        >
          Please Login First
        </CustomText>

        <View style={{ flex: 1 }} />
        <CustomButton
          title={'SignIn'}
          style={{
            backgroundColor: ColorConstants.black,
            marginHorizontal: DimensionConstants.fifteen,
            marginBottom: DimensionConstants.five,
          }}
          onPress={() => {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'SignIn' }],
              }),
            );
            setLoginVisible(false);
          }}
        />
      </BottomSheetModal>

      {/* Please try again after 24 hours modal */}
      <BottomSheetModal
        visible={showCantApplyModal}
        onClose={() => setShowCantApplyModal(false)}
        height={height / 2.5}
      >
        <RegisterModalStatus
          verificationCode={verificationCode} // title should be "You cannot apply right now."
          onClose={() => setShowCantApplyModal(false)}
        />
      </BottomSheetModal>

      <BottomSheetModal
        visible={isNaN(activeStatusModal)}
        onClose={() => setActiveStatusModal(null)}
        height={380}
        isLoaderEnable={isLoading}
      >
        <RegisterModalStatus
          verificationCode={activeStatusModal}
          onClose={() => setActiveStatusModal(null)}
        />
      </BottomSheetModal>
    </View>
  );
};

export default React.memo(Home);
