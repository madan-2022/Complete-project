// FinanceCalculatorCard.tsx
import React, { useState, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  Pressable,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Control, FieldValues, UseFormSetValue } from 'react-hook-form';
import { t } from 'i18next';

import Slider from '../components/slider';
import LabeledToggle from '../components/LabeledToggle';
import Calculator from '../../../../assets/icons/Calculator';
import InfoIcon2 from '../../../../assets/icons/InfoIcon2';
import DownArrowIcon from '../../../../assets/icons/DownArrowIcon';
import RightSideArrow from '../../../../assets/icons/RightSideArrow';
import TriangledDash from '../../../../assets/icons/TriangledDash';
import AmountSlider from '../../../../components/CustomAmountSlider';
import CustomButton from '../../../../components/CustomButton';
import CustomInputField, { INPUT_TYPE } from '../../../../components/CustomInputField';
import SmallLabeledInput from '../../../../components/CustomSmallInputField';
import CustomText from '../../../../components/CustomText';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { ImageConstants } from '../../../../constants/ImageConstants';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@reduxjs/toolkit/query';
import { showToast } from '../../../../utils/utils';
import { resetLoanData } from '../../LoanApplicationFlow/createLoanSlice';
import { CommonActions, useNavigation } from '@react-navigation/native';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import { ColorConstants } from '../../../../constants/ColorConstants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FormInput from '../../../../components/FormComponent/FormInput/FormInput';
import ShowError from '../../../../assets/images/ShowError';
import calculatorServices from './calculatorServices';
import CreateLoanService from '../../LoanApplicationFlow/CreateLoanService';

export interface SliderCfg {
  name: string;
  labelKey: string;
  min: number;
  max: number;
}

export interface FinanceResults {
  apr: string;
  totalAmount: string;
  financeTenure: string;
  monthlyPayment: string;
}

export interface ApiResponse {
  maxObligation: number;
  existingObligations: number;
  emiCapacity: number;
  eligibleLoanAmount: number;
  calculatedEmi: number;
  eligible: boolean;
  message: string;
}

// New EMI API interfaces
export interface EmiCalculationRequest {
  calculationType: string;
  aaplFormNo: string;
  loanAmount: string;
  tenure: string;
  recoveryPercent: string;
  noOfInstl: string;
  intRate: string;
  instlRoundType: string;
  instlRound: string;
  makerId: string;
}

export interface EmiCalculationResponse {
  response: {
    EmiCalculatorOperationResponse: {
      return: {
        operationStatus: {
          message: string;
          status: string;
        };
        calculatedTenure: string;
        emiAmount: string;
        calculatedLoanAmount: string;
      };
    };
  };
  statusMessage: string;
  statusCode: string;
}

export interface ApiRequestWrapper {
  channelId: string;
  transactionID: string;
  language: string;
  apiName: string;
  request: {
    monthlyIncome: number;
    monthlyInstallments: number;
    creditCardLimit: number;
    employmentType: string;
    subsidyProperty: boolean;
    nonSubsidyProperty: boolean;
    loanTenureMonths: number;
    homefinanceobligation: number;
    mortgagesubsidiary: number;
  };
}

export interface ApiResponseWrapper {
  statusCode: string;
  statusMessage: string;
  response: ApiResponse;
}

export interface FinanceCardProps<T extends FieldValues> {
  control: Control<T>;
  values: T;
  setValue: UseFormSetValue<T>;
  resetForm: () => void;
  showSectorPicker: () => void;
  styles: ReturnType<any>;
  theme: any;
  results: FinanceResults;
  watch: any;
  profitRate?: number; // Add profit rate prop
  applicationType?: any;
  setIsLoading?: any;
  setActiveStatusModal?: any;
}

const slidersCfg: SliderCfg[] = [
  { name: 'age', labelKey: 'age', min: 17, max: 70 },
  { name: 'tenure', labelKey: 'monthlyTenure', min: 6, max: 60 },
];

const FinanceCalculatorCard = <T extends FieldValues>({
  control,
  values,
  setValue,
  watch,
  theme,
  showSectorPicker,
  resetForm,
  styles: sx,
  setFocus,
  applicationType,
  setActiveStatusModal,
  setIsLoading,
  results: initialResults,
  profitRate = 15.25, // Default profit rate
}: FinanceCardProps<T>) => {
  const [personalData, setPersonalData] = useState({});
  const [hasCalculated, setHasCalculated] = useState(false);

  const [age, setAge] = useState(18);



  const [expanded, setExpanded] = useState(true);

  const [monthly, setMonthly] = useState(6);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isCalculatingEmi, setIsCalculatingEmi] = useState(false);
  const [results, setResults] = useState<FinanceResults>(initialResults);
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const [mortrage, setMortrage] = useState(false);
  const [loginvisible, setLoginVisible] = useState(false);

  const registerData = useSelector((state: RootState) => state.registration);
  const { createAccount } = registerData;

  // Helper function to get maximum allowed tenure based on age and sector
  const getMaxTenure = (currentAge: number, sector: string): number => {
    if (sector === 'Student') {
      return Math.min(60, Math.max(6, 60 - currentAge)); // age + tenure <= 60
    } else if (sector === 'Retired') {
      return Math.min(60, Math.max(6, 70 - currentAge)); // age + tenure <= 70
    }
    return 60; // default max from slidersCfg
  };

  // Function to prepare loan eligibility API payload
  const prepareApiPayload = (): ApiRequestWrapper => {
    const employmentType =
      values?.Sector?.toLowerCase() === 'student'
        ? 'student'
        : values?.Sector?.toLowerCase() === 'retired'
        ? 'retired'
        : 'salaried';

    return {
      channelId: '123',
      transactionID: createAccount?.TransactionID || '8791842033',
      language: '23145496',
      apiName: 'loanOffer',
      request: {
        // monthlyIncome: parseFloat(
        //   values?.monthlyIncome?.replace(/,/g, '') || '0',
        // ),
         monthlyIncome: parseFloat(
  String(values?.monthlyIncome).replace(/,/g, '') || '0'
),
        monthlyInstallments: parseFloat(
          values?.allMonthlyInstallments?.replace(/,/g, '') || '0',
        ),
        creditCardLimit: parseFloat(
          values?.CreditCardLimit?.replace(/,/g, '') || '0',
        ),
        employmentType: 'salaried',
        subsidyProperty: values?.mortgageSubsidy || false,
        nonSubsidyProperty:
          (values?.motageObligations && !values?.mortgageSubsidy) || false,
        loanTenureMonths: monthly,
        homefinanceobligation: parseFloat(
          values?.homeFinanceObligation?.replace(/,/g, '') || '0',
        ),
        mortgagesubsidiary: parseFloat(
          values?.mortgageSubsidiary?.replace(/,/g, '') || '0',
        ),
      },
    };
  };

  // Function to prepare EMI calculation API payload
  const prepareEmiApiPayload = (loanAmount: number): EmiCalculationRequest => {
    return {
      calculationType: 'E',
      aaplFormNo: '60090',
      loanAmount: loanAmount.toString(),
      tenure: monthly.toString(),
      recoveryPercent: '100',
      noOfInstl: monthly.toString(),
      intRate: profitRate.toString(),
      instlRoundType: 'U',
      instlRound: '2',
      makerId: '0000006',
    };
  };

  // Function to call the EMI calculation API
  const calculateEmi = async (loanAmount: number) => {
    if (!loanAmount || loanAmount <= 0) {
      return;
    }

    setIsCalculatingEmi(true);

    try {
      const payload = prepareEmiApiPayload(loanAmount);
      console.log('EMI API Payload:', payload);

      const response = await calculatorServices.calculateEMI(payload);

      console.log('EMI API Response:', response);

      if (response?.data?.statusCode !== '200') {
        showToast(
          response?.data?.statusMessage || 'EMI calculation failed',
          'error',
        );
      }

      const emiResponse =
        response?.data?.response?.EmiCalculatorOperationResponse?.return;

      if (emiResponse?.operationStatus?.status === '1') {
        const updatedResults: FinanceResults = {
          ...results,
          monthlyPayment: parseFloat(emiResponse?.emiAmount).toLocaleString(),
          totalAmount: parseFloat(
            emiResponse?.calculatedLoanAmount,
          ).toLocaleString(),
          financeTenure: `${emiResponse?.calculatedTenure} months`,
          apr: `${profitRate}%`,
        };

        setResults(updatedResults);
      }
    } catch (error) {
      console.error('EMI API Error seen:', error);
      showToast('Failed to calculate EMI. Please try again.', 'error');
    } finally {
      setIsCalculatingEmi(false);
    }
  };

  // Function to call the loan eligibility calculation API
  const calculateLoan = async () => {
    if (!values?.monthlyIncome) {
      showToast('Please fill in Monthly Income', 'error');
      return;
    }

    setIsCalculating(true);

    try {
      const payload = prepareApiPayload();
      console.log('API Payload:', payload);

      const response = await fetch(
        // 'http://uat.dufaa.saudia.host:8082/Dufaafinance/api/loan-offer',
        'http://dev.dufaa.saudia.host:8080/Dufaafinance/api/loan-offer',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiResponseWrapper = await response.json();
      console.log('API Response:', data);

      // Check if the API call was successful
      if (data.statusCode !== '200') {
        throw new Error(data.statusMessage || 'API call failed');
      }

      const apiResponse = data.response;
      setApiResponse(apiResponse);

      // Update results with API response
      const newResults: FinanceResults = {
        apr: `${profitRate}%`,
        totalAmount: apiResponse.eligibleLoanAmount.toLocaleString(),
        financeTenure: `${monthly} months`,
        monthlyPayment: apiResponse.calculatedEmi.toLocaleString(),
      };

      setResults(newResults);
      setHasCalculated(true);

      // Update the amount slider with eligible loan amount
      const eligibleAmount = Math.min(
        Number(apiResponse.eligibleLoanAmount),
        14400,
      );
      setValue('amount' as keyof T, eligibleAmount as T[keyof T]);

      // Calculate EMI for the eligible amount
      await calculateEmi(eligibleAmount);

      if (!apiResponse.eligible) {
        showToast('You are not eligible for a loan at this time', 'error');
      } else {
        showToast('Congratulations! You are eligible for a loan', 'success');
      }
    } catch (error) {
      console.error('API Error:', error);
      showToast('Failed to calculate loan. Please try again.', 'error');
    } finally {
      setIsCalculating(false);
    }
  };

  const [isGuestUser, setIsGuestUser] = useState(false);

  const fetchDupeData = async (navigateTo: string) => {
    setIsLoading(true);
    const savedNationalId = await AsyncStorage.getItem('nationalId');
    const userData = await AsyncStorage.getItem('userdetails');
    const updatedUser = await JSON.parse(userData);

    const payload = {
      channelId: 'Mobile',
      transactionID: updatedUser?.transactionId || updatedUser?.trans_ID,
      language: 'EN',
      apiName: 'checkDedupe',
      request: {
        cif: '966500000000',
        nationalID: updatedUser?.national_ID || savedNationalId,
        mobileNumber: updatedUser?.contactNo,
      },
    };

    try {
      const result = await CreateLoanService.chechDupeData(payload);

      if (
        result?.data?.statusCode === '200' &&
        result?.data?.response?.status === 'Passed'
      ) {
        navigation.navigate(navigateTo);
      } else {
        setActiveStatusModal('FAILED_DEDUPE_ERROR');
      }
    } catch (err) {
      setActiveStatusModal('FAILED_DEDUPE_ERROR');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const userData = await AsyncStorage.getItem('userdetails');
        if (userData) {
          const updatedUser = JSON.parse(userData);
          setPersonalData(updatedUser);

          if (updatedUser?.dob) {
            const birthDate = new Date(updatedUser.dob);
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (
              monthDiff < 0 ||
              (monthDiff === 0 && today.getDate() < birthDate.getDate())
            ) {
              age--;
            }
            setAge(age);
          }
        }
      } catch (err) {
        console.log('Error reading AsyncStorage:', err);
      }
    };

    getUserDetails();
  }, []);
  // Effect to handle amount slider changes and calculate EMI
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const currentAmount = values?.amount as number;
      if (currentAmount && hasCalculated && apiResponse) {
        // Only calculate EMI if we have initial loan eligibility response
        calculateEmi(currentAmount);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(timeoutId);
  }, [values?.amount, monthly, profitRate]); // Include monthly and profitRate as dependencies

  // Effect to handle sector changes and adjust monthly tenure if needed
  useEffect(() => {
    const sector = values?.Sector;
    if (sector === 'Student' || sector === 'Retired') {
      const maxAllowedTenure = getMaxTenure(age, sector);
      if (monthly > maxAllowedTenure) {
        setMonthly(maxAllowedTenure);
      }
    }
  }, [values?.Sector, age]);

  // Effect to recalculate EMI when tenure changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const currentAmount = values?.amount as number;
      if (currentAmount && hasCalculated) {
        calculateEmi(currentAmount);
      }
    }, 300); // Shorter debounce for tenure changes

    return () => clearTimeout(timeoutId);
  }, [monthly]);

  const renderSliders = () =>
    slidersCfg.map(cfg => {
      let maxValue = cfg.max;

      // Calculate dynamic max for tenure based on age and sector
      if (cfg.name === 'tenure') {
        maxValue = getMaxTenure(age, values?.Sector);
      }

      return (
        <React.Fragment key={cfg.name}>
          <Slider
            label={t(`dashboard-screen.${cfg.labelKey}`)}
            min={cfg.min}
            max={maxValue}
            value={
              cfg.name === 'age'
                ? Math.min(age, 70, maxValue)
                : Math.min(monthly, maxValue)
            }
            onChange={e => {
              const clamped = Math.min(e, maxValue);
              if (cfg.name === 'age') {
                if (clamped >= 17) {
                  setAge(clamped);

                  const sector = values?.Sector;
                  const maxTenure = getMaxTenure(clamped, sector);

                  if (monthly > maxTenure) {
                    setMonthly(maxTenure);
                  }
                }
              } else {
                const sector = values?.Sector;
                let isValid = false;

                if (sector === 'Student') {
                  isValid = age + clamped <= 60;
                } else if (sector === 'Retired') {
                  isValid = age + clamped <= 70;
                } else {
                  isValid = clamped >= cfg.min && clamped <= maxValue;
                }

                if (isValid) {
                  setMonthly(clamped);
                }
              }
            }}
          />

          <View style={sx.divider} />
        </React.Fragment>
      );
    });

  const handleReset = () => {
    resetForm();
    setAge(18);
    setMonthly(6);
    setResults(initialResults);
    setApiResponse(null);
    setHasCalculated(false);
  };

  console.log(values?.Sector, 'current sector');
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const minAmount = 5000;
  const maxAmount =
    Number(apiResponse?.eligibleLoanAmount) > minAmount
      ? Number(apiResponse?.eligibleLoanAmount)
      : minAmount;

  return (
    <View style={sx.root}>
      <View style={sx.card}>
        {/* header */}
        <View style={sx.headerRow}>
          <View style={sx.headerTextBlock}>
            <CustomText
              h16
              h16Style={{ fontWeight: '800' }}
              color={theme.primaryTextColor}
            >
              {t('dashboard-screen.financeCalculator')}
            </CustomText>
            <CustomText
              h14
              fontWeight="400"
              color={theme.lightText}
              h14Style={sx.subtitle}
            >
              {t('dashboard-screen.fillFieldsEstimate')}
            </CustomText>
          </View>
          <View style={sx.calculatorWrapper}>
            <Calculator />
          </View>
        </View>

        {/* body */}
        {expanded && (
          <>
            <View style={sx.formBox}>
              {/* monthly income */}
              <CustomInputField
                control={control}
                name="monthlyIncome"
                label={t('dashboard-screen.monthlyIncome')}
  valueType={INPUT_TYPE.AMOUNT} 
                showBorder={false}
                customStyles={{ marginVertical: 0 }}
              />
              <View style={sx.divider} />

              {/* sector */}
              <Pressable onPress={showSectorPicker}>
                <CustomInputField
                  control={control}
                  name="Sector"
                  label={t('dashboard-screen.sector')}
                  disabled
                  showBorder={false}
                  customStyles={{ marginVertical: 0 }}
                />
              </Pressable>
              <View style={sx.divider} />

              {/* sliders */}
              {renderSliders()}

              {/* toggles */}
              <LabeledToggle
                labelStyle={{ fontWeight: '500' }}
                label={t('dashboard-screen.saudiNational')}
                value={true}
                onChange={v =>
                  setValue('isSaudiNational' as keyof T, v as T[keyof T])
                }
              />
              <View style={sx.toggleSpacer} />
              <View style={sx.divider} />
              <LabeledToggle
                labelStyle={{ fontWeight: '500' }}
                label={t('dashboard-screen.haveLoanObligations')}
                value={values.hasLoanObligations as unknown as boolean}
                onChange={v =>
                  setValue('hasLoanObligations' as keyof T, v as T[keyof T])
                }
              />
              {values.hasLoanObligations && (
                <>
                  <SmallLabeledInput
                    control={control}
                    name="allMonthlyInstallments"
                    label={t('dashboard-screen.allMonthlyInstallments')}
                  />
                  <SmallLabeledInput
                    control={control}
                    name="CreditCardLimit"
                    label={t('dashboard-screen.creditCardLimit')}
                  />
                  <LabeledToggle
                    label={t('dashboard-screen.mortgageObligations')}
                    value={values.motageObligations as unknown as boolean}
                    onChange={v =>
                    {
                      if(v==false){
                         setValue('mortgageSubsidy',false)
                      }
                      setValue('motageObligations' as keyof T, v as T[keyof T])

                    }
                    }
                  />
                  {watch('motageObligations') && (
                    <SmallLabeledInput
                      control={control}
                      name="homeFinanceObligation"
                      label={t('dashboard-screen.homeFinanceObligation')}
                    />
                  )}
                  <LabeledToggle
                    label={t('dashboard-screen.mortgageSubsidy')}
                    value={values.mortgageSubsidy as unknown as boolean}
                    onChange={v => {
                    if(values.motageObligations!==false)
                      setValue('mortgageSubsidy' as keyof T, v as T[keyof T]);
                      setMortrage(!!v);
                    }}
                  />
{/* 
                  {values.mortgageSubsidy  && (
                    <SmallLabeledInput
                      control={control}
                      name="mortgageSubsidiary"
                      label={t('Mortgage subsidiary')}
                    />
                  )} */}
                </>
              )}
            </View>

            {/* results */}
            <View style={sx.resultSection}>
              <View style={sx.calcRow}>
                <CustomText onPress={handleReset} style={sx.resetText}>
                  {t('dashboard-screen.resetValues')}
                </CustomText>
                <CustomButton
                  title={
                    isCalculating
                      ? 'Calculating...'
                      : t('dashboard-screen.calculate')
                  }
                  style={[sx.calcButton, { opacity: isCalculating ? 0.7 : 1 }]}
                  onPress={calculateLoan}
                  disabled={
    isCalculating ||
    !values?.monthlyIncome ||
    !values?.Sector
  }
                />
              </View>
            </View>

            {hasCalculated && (
              <View style={{}}>
                <View
                  style={{
                    marginHorizontal: -DimensionConstants.fifteen,
                    marginTop: DimensionConstants?.ten,
                  }}
                >
                  <TriangledDash />
                </View>
                {apiResponse && (
                  <View
                    style={{
                      backgroundColor: apiResponse.eligible
                        ? '#E8F5E8'
                        : '#FFF2F2',
                      padding: DimensionConstants.ten,
                      borderRadius: 8,
                      marginTop: DimensionConstants.ten,
                      borderWidth: 1,
                      borderColor: apiResponse.eligible ? '#4CAF50' : '#F44336',
                    }}
                  >
                    <CustomText
                      h14
                      color={apiResponse.eligible ? '#2E7D32' : '#C62828'}
                      style={{ textAlign: 'center', fontWeight: 'bold' }}
                    >
                      {apiResponse.message}
                    </CustomText>
                  </View>
                )}

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: DimensionConstants.twenty,
                  }}
                >
                  <Image
                    source={ImageConstants.CurrencyLogo}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                  <CustomText
                    h20
                    color={theme.primaryTextColor}
                    h20Style={sx.amount}
                  >
                    {results.totalAmount}
                  </CustomText>
                  {isCalculatingEmi && (
                    <CustomText
                      h12
                      color={theme.lightText}
                      style={{ marginLeft: 8 }}
                    >
                      (Updating...)
                    </CustomText>
                  )}
                </View>
                <View
                  style={[sx.divider, { width: '30%', alignSelf: 'center' }]}
                />

                {/* slider preview */}
                <AmountSlider
                  min={minAmount}
                  max={maxAmount}
                  step={100}
                  value={values.amount as unknown as number}
                  onChange={v => setValue('amount' as keyof T, v as T[keyof T])}
                />

                {[
                  ['apr', results.apr],
                  ['totalAmount', results.totalAmount],
                ].map(([key, val]) => (
                  <View key={key} style={sx.resultRow}>
                    <CustomText h15 color={theme.primaryTextColor}>
                      {t(`dashboard-screen.${key}`)}
                    </CustomText>
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      {key === 'totalAmount' && (
                        <Image
                          source={ImageConstants.CurrencyLogo}
                          style={{ width: 16, height: 16, marginRight: 4 }}
                          resizeMode="contain"
                        />
                      )}
                      <CustomText
                        h15
                        fontWeight="700"
                        color={theme.primaryTextColor}
                      >
                        {val}
                      </CustomText>
                    </View>
                  </View>
                ))}
                <View style={sx.resultDivider} />

                {/* Finance Tenure & Monthly Payment */}
                {[
                  ['financeTenure', results.financeTenure],
                  ['monthlyPayment', results.monthlyPayment],
                ].map(([key, val]) => (
                  <View key={key} style={sx.resultRow}>
                    <CustomText h15 color={theme.primaryTextColor}>
                      {t(`dashboard-screen.${key}`)}
                    </CustomText>
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      {key === 'monthlyPayment' && (
                        <Image
                          source={ImageConstants.CurrencyLogo}
                          style={{ width: 16, height: 16, marginRight: 4 }}
                          resizeMode="contain"
                        />
                      )}
                      <CustomText
                        h15
                        fontWeight="700"
                        color={theme.primaryTextColor}
                      >
                        {val}
                        {key === 'monthlyPayment' && isCalculatingEmi && (
                          <CustomText
                            h12
                            color={theme.lightText}
                            style={{ marginLeft: 4 }}
                          >
                            {' '}
                            (updating...)
                          </CustomText>
                        )}
                      </CustomText>
                    </View>
                  </View>
                ))}

                <View
                  style={[
                    sx.divider,
                    { marginVertical: DimensionConstants.ten },
                  ]}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {(applicationType === 'NEW_APPLICATION' ||
                    applicationType === null ||
                    applicationType === undefined) && (
                    <TouchableOpacity
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                      onPress={async () => {
                        const nationalId = await AsyncStorage.getItem(
                          'nationalId',
                        );
                        const navigateTo = 'LoanApplication'; // or get from your config if dynamic

                        if (nationalId && navigateTo) {
                          fetchDupeData(navigateTo);
                        } else {
                          setIsGuestUser(true);
                        }
                      }}
                    >
                      <CustomText
                        h16
                        color={theme.primaryColor}
                        h16Style={sx.applyNow}
                      >
                        {t('dashboard-screen.applyNow')}
                      </CustomText>
                      <RightSideArrow color={theme.primaryColor} />
                    </TouchableOpacity>
                  )}
                </View>
                <View style={sx.infoRow}>
                  <InfoIcon2 />
                  <CustomText
                    h10
                    color={theme.lightText}
                    h10Style={sx.infoText}
                  >
                    {t('dashboard-screen.infoIcon')}
                  </CustomText>
                </View>
              </View>
            )}
          </>
        )}
      </View>
      <View
        style={{
          borderBottomRightRadius: DimensionConstants.twenty,
          borderBottomLeftRadius: DimensionConstants?.twenty,
          backgroundColor: theme.whiteColor,
          paddingVertical: DimensionConstants.twenty,
          paddingHorizontal: DimensionConstants?.fifteen,
        }}
      >
        <View style={sx.divider} />
        <TouchableOpacity
          onPress={() => {
            setExpanded(p => !p);
          }}
          style={sx.toggleButton}
        >
          <View style={sx.toggleButtonRow}>
            <CustomText
              h14
              fontWeight="400"
              color={theme.lightText}
              h14Style={{ marginRight: 10 }}
            >
              {t(
                expanded
                  ? 'dashboard-screen.collapse'
                  : 'dashboard-screen.expand',
              )}
            </CustomText>
            <View
              style={{ transform: [{ rotate: expanded ? '180deg' : '0deg' }] }}
            >
              <DownArrowIcon color={theme.borderColor} />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <BottomSheetModal
        visible={loginvisible}
        onClose={() => setLoginVisible(false)}
      >
        <View style={{ alignItems: 'center' }}>
          <ShowError width={200} height={100} />
        </View>
        <CustomText
          h20
          style={{
            fontWeight: '700',
            color: theme?.primaryTextColor,
            textAlign: 'center',
            margin: DimensionConstants.twelve,
          }}
        >
          To apply for personal finance, please sign in or create account
        </CustomText>

        <View style={{ flex: 1 }} />
        <View
          style={{
            marginBottom: DimensionConstants?.five,
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <CustomButton
            title={'Sign In'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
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
          <CustomButton
            title={'Create Account'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
            }}
            onPress={() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'createAccount' }],
                }),
              );
              setLoginVisible(false);
            }}
          />
        </View>
      </BottomSheetModal>

      <BottomSheetModal
        visible={isGuestUser}
        onClose={() => setIsGuestUser(false)}
      >
        <View style={{ alignItems: 'center' }}>
          <ShowError width={200} height={100} />
        </View>
        <CustomText
          h20
          style={{
            fontWeight: '700',
            color: theme?.primaryTextColor,
            textAlign: 'center',
            margin: DimensionConstants.twelve,
          }}
        >
          To apply for personal finance, please sign in or create account
        </CustomText>

        <View style={{ flex: 1 }} />
        <View
          style={{
            marginBottom: DimensionConstants?.five,
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <CustomButton
            title={'Sign In'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
            }}
            onPress={() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'SignIn' }],
                }),
              );
              setIsGuestUser(false);
            }}
          />
          <CustomButton
            title={'Create Account'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
            }}
            onPress={() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'createAccount' }],
                }),
              );
              setIsGuestUser(false);
            }}
          />
        </View>
      </BottomSheetModal>
    </View>
  );
};

export default FinanceCalculatorCard;
