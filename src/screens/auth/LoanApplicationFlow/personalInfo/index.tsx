import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';

import CustomText from '../../../../components/CustomText';
import CustomInput, { INPUT_TYPE } from '../../../../components/customInput';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import FormInput from '../../../../components/FormComponent/FormInput/FormInput';
import Spacing from '../../../../components/Spacing';
import { customMdnOption } from '../../../../utils/customMdnOption';
import useCurrentLang from '../../../../utils/useCurrentLang';
import LabeledToggle from '../../Dashboard/components/LabeledToggle';
import CustomButton from '../../../../components/CustomButton';
import {
  setExtraPersonalDetails,
  setNoOfDepentant,
  setPersonalInformation,
} from '../createLoanSlice';
import { RootState, store } from '../../../../redux/Store';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PersonalInformation: React.FC = ({
  handleNext,
  handleBack,
  setState,
}) => {
  const mdmPayload = useSelector((state: any) => state.mdm);
  const { isRtl, dir } = useCurrentLang();

  const personalDetails = useSelector(
    (state: RootState) => state.createLoan.no_of_dependenet,
  );

  const extraInfo = useSelector(
    (state: RootState) => state.createLoan.extraPersonalDetails,
  );

  const updatedState = useSelector(
    (state: RootState) => state.createLoan.loanData.personal_information,
  );

  const dispatch = useDispatch();

const validationSchema = Yup.object().shape({
  marital_status: Yup.string().required('Marital status is required'),

  no_of_dependenet_in_private_school: Yup.number()
    .transform((value, originalValue) => originalValue === '' ? undefined : value)
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('No of dependents in private school is required'),

  no_of_dependenet_in_public_school: Yup.number()
    .transform((value, originalValue) => originalValue === '' ? undefined : value)
    .typeError('Must be a number')
    .min(0, 'Cannot be negative')
    .required('No of dependents in public school is required'),

  purpose_of_loan: Yup.string().required('Purpose of loan is required'),
  home_type: Yup.string().required('Home type is required'),

  no_of_dependenet: Yup.number()
    .transform((value, originalValue) => originalValue === '' ? undefined : value)
    .typeError('Please enter a valid number')
    .min(0, 'No of dependents cannot be negative')
    .test(
      'min-sum-validation',
      'Total dependents must be greater than or equal to the sum of private and public school dependents',
      function (value) {
        const { no_of_dependenet_in_private_school, no_of_dependenet_in_public_school } = this.parent;
        const privateDependents = Number(no_of_dependenet_in_private_school) || 0;
        const publicDependents = Number(no_of_dependenet_in_public_school) || 0;
        const totalValue = Number(value) || 0;
        const sum = privateDependents + publicDependents;

        if (totalValue === 0 && sum === 0) return true;
        return totalValue >= sum;
      }
    ),

  work_status: Yup.string().required("Work status is required"),

  employeement_sector: Yup.string().when('work_status', {
    is: (val) => val === 'EMPLOYED',
    then: (schema) => schema.required('Employment sector is required'),
    otherwise: (schema) => schema.notRequired()
  }),

  occupation: Yup.string().when(['work_status', 'employeement_sector'], {
    is: (work_status, employeement_sector) => 
      (work_status === 'EMPLOYED' && employeement_sector !== '3') || work_status === 'RETIRED',
    then: (schema) => schema.required('Occupation is required'),
    otherwise: (schema) => schema.notRequired()
  }),

  rank: Yup.string().when(['work_status', 'employeement_sector'], {
    is: (work_status, employeement_sector) => work_status === 'EMPLOYED' && employeement_sector === '3',
    then: (schema) => schema.required('Rank is required'),
    otherwise: (schema) => schema.notRequired()
  }),
});

  const {
    control,
    handleSubmit,
    setFocus,
    watch,
    setValue,
    reset,
    trigger,
    formState: { errors },
  } = useForm<any>({
    defaultValues: {
      marital_status: updatedState?.marital_status || '',
      // Fixed: Use empty string as default instead of '0'
      no_of_dependenet_in_private_school:
        updatedState?.no_of_dependenet_in_private_school > 0
          ? String(updatedState?.no_of_dependenet_in_private_school)
          : '',
      no_of_dependenet_in_public_school:
        updatedState?.no_of_dependenet_in_public_school > 0
          ? String(updatedState?.no_of_dependenet_in_public_school)
          : '',
      purpose_of_loan: updatedState?.purpose_of_loan || '',
      home_type: updatedState?.home_type || '',
      political_exposed: updatedState?.political_exposed || false,
      work_status: extraInfo?.work_status || '',
      employeement_sector: updatedState?.employeement_sector || '',
      occupation: updatedState?.occupation || '',
      // Fixed: Use empty string as default instead of '0'
      // no_of_dependenet: personalDetails > 0 ? String(personalDetails) : '',
      rank: updatedState?.rank || '',

      no_of_dependenet: updatedState?.totalNoOfDependents > 0 ? String(updatedState?.totalNoOfDependents) : '0',
    },
    mode: 'onChange',
    resolver: yupResolver(validationSchema),
  });

  const [selectedWorkStatus, setSelectedWorkStatus] = useState(null);
  const [selectedEmploymentSector, setSelectedEmploymentSector] =
    useState(null);

  const paymentModeOptions = customMdnOption('maritalStatus', mdmPayload, 'en');
  const purposeOfLoan = customMdnOption('purposeofLoan', mdmPayload, 'en');
  const homeType = customMdnOption('homeType', mdmPayload, 'en');
  const workStatus = customMdnOption('workStatus', mdmPayload, 'en');
  const employementSector = customMdnOption(
    'employmentSector',
    mdmPayload,
    'en',
  );
  const occupation = customMdnOption('occupation', mdmPayload, 'en');
  const rankOption = customMdnOption('rank', mdmPayload, 'en');

  const { t } = useTranslation();
  const form = watch();

  const SelectField = ({
    label,
    name,
    options,
    modalLabel,
    keyIndex,
  }: {
    label: string;
    name: string;
    options: Array<any>;
    modalLabel: string;
    keyIndex: string;
  }) => {
    return (
      <View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CustomText style={styles.textLabel}>{label}</CustomText>

          <FormInput
            name={keyIndex}
            control={control}
            setFocus={setFocus}
            type="select"
            modallabel={modalLabel}
            options={options}
            isErrorEnable
          />
        </View>
        {errors[keyIndex]?.message && (
          <CustomText
            style={{
              color: 'red',
              marginTop: DimensionConstants?.five,
              marginLeft: DimensionConstants?.five,
              width: 200,
            }}
          >
            {errors[keyIndex]?.message}
          </CustomText>
        )}
      </View>
    );
  };

  const FormField = ({
    label,
    name,
    options,
    modalLabel,
    keyIndex,
  }: {
    label: string;
    name: string;
    options: Array<{ label: string; value: string }>;
    modalLabel: string;
    keyIndex: string;
  }) => {
    return (
      <View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CustomText style={{ width: '80%', top: 10 }}>{label}</CustomText>
          <View style={{ width: '18%', height: 36 }}>
            <CustomInput
              show={true}
              name={keyIndex ?? ''}
              control={control}
              placeholder="0" // Add placeholder to show expected input
              valueType={INPUT_TYPE.ID}
              maxLength={2}
              height={36}
              isErrorEnable
              // Add onFocus handler to clear '0' when user starts typing
              onFocus={() => {
                const currentValue = watch(keyIndex);
                if (currentValue === '0') {
                  setValue(keyIndex, '');
                }
              }}
            />
          </View>
        </View>
        {errors[keyIndex]?.message && (
          <CustomText
            style={{
              color: 'red',
              marginTop: DimensionConstants?.five,
              marginLeft: DimensionConstants?.five,
              width: 220,
            }}
          >
            {errors[keyIndex]?.message}
          </CustomText>
        )}
      </View>
    );
  };

  let arr = [
    {
      name: 'Full name',
      value: updatedState?.full_name,
    },
    {
      name: 'National ID',
      value: updatedState?.national_id,
    },
    {
      name: 'Age',
      value: updatedState?.age + ' Yrs',
    },
  ];

  const privateSchool = watch('no_of_dependenet_in_private_school');
  const publicSchool = watch('no_of_dependenet_in_public_school');
  const noOfDependent = watch('no_of_dependenet');
  const employeementSectorValue = watch('employeement_sector');

  useEffect(() => {
    trigger('no_of_dependenet');
  }, [privateSchool, publicSchool, noOfDependent]);

  const submitDetails = async data => {
    setState(
      Number(watch('no_of_dependenet')) || 0, // Handle empty string case
    );
    try {
      const updatedState: any =
        store.getState().createLoan.loanData.personal_information;
      console.log(data.no_of_dependenet);

      await dispatch(setNoOfDepentant(data.no_of_dependenet || 0)); // Handle empty string
      await dispatch(
        setExtraPersonalDetails({ work_status: data?.work_status }),
      );

      const elee = {
        ...updatedState,
        ...data,
        // Convert empty strings to 0 for numeric fields
        no_of_dependenet_in_private_school:
          Number(data.no_of_dependenet_in_private_school) || 0,
        no_of_dependenet_in_public_school:
          Number(data.no_of_dependenet_in_public_school) || 0,
        work_status: data?.work_status === 'EMPLOYED' ? true : false,
        totalNoOfDependents: data?.no_of_dependenet,
      };
      delete elee.no_of_dependenet;

      await dispatch(setPersonalInformation({ ...elee }));

      if (handleNext) {
        handleNext();
      }
    } catch (err) {
      console.log('err', err);
    }
  };

  const elee = [
    {
      value: 1,
      label: 'hiii',
    },
    {
      value: 2,
      label: 'Byiii',
    },
  ];

  console.log(watch('employeement_sector'), 'dkjfkhmgk');

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ paddingHorizontal: 20 }}>
        <CustomText style={styles.text}>
          {t('LoanApplication.personalInformation')}
        </CustomText>

        <View style={{ flex: 1, borderRadius: 16 }}>
          <View style={{ height: '100%' }}>
            <View style={styles.column}>
              {arr.map((item, index) => {
                return (
                  <View key={index} style={styles.row}>
                    <CustomText style={styles.text2}>{item?.name}</CustomText>
                    <CustomText style={styles.text2}>{item?.value}</CustomText>
                  </View>
                );
              })}
            </View>

            <View
              style={{
                backgroundColor: '#fff',
                borderRadius: 16,
                paddingHorizontal: 16,
              }}
            >
              <SelectField
                modalLabel="Marital Status"
                keyIndex={'marital_status'}
                label={t('LoanApplication.maritalStatus')}
                options={paymentModeOptions?.options}
              />

              <FormField
                keyIndex={'no_of_dependenet'}
                label={t('LoanApplication.noOfDependents')}
                name={'No of dependents'}
              />

              <Spacing height={10} />

              <Spacing height={10} />
              <FormField
                keyIndex={'no_of_dependenet_in_public_school'}
                label={t('LoanApplication.noOfDependentsInPublicSchools')}
                name={'No of dependents in public schools'}
              />

              <Spacing height={20} />
              <FormField
                keyIndex={'no_of_dependenet_in_private_school'}
                label={t('LoanApplication.noOfDependentsInPrivateSchools')}
                name={'No of dependents in private schools'}
              />

              <Spacing height={35} />
              <View style={{ height: 1, backgroundColor: 'lightgray' }} />

              <SelectField
                modalLabel="of finance"
                keyIndex={'purpose_of_loan'}
                label={t('LoanApplication.purposeOfFinance')}
                options={purposeOfLoan?.options}
              />

              <SelectField
                modalLabel="Home Type"
                keyIndex={'home_type'}
                label={t('LoanApplication.homeType')}
                options={homeType?.options}
              />

              <LabeledToggle
                paddingHorizontal={0}
                marginHorizontal={0}
                label={t('LoanApplication.politicallyExposed')}
                value={form.political_exposed}
                onChange={checked => {
                  setValue('political_exposed', checked);
                }}
              />

              <Spacing height={20} />
            </View>

            {
              <View>
                <CustomText
                  style={{
                    color: 'black',
                    margin: 19,
                    fontSize: 17,
                    fontWeight: '600',
                  }}
                >
                  Employment Information
                </CustomText>

                <View
                  style={{
                    backgroundColor: 'white',
                    borderRadius: 16,
                    paddingHorizontal: 16,
                  }}
                >
                  <SelectField
                    modalLabel="Work Status"
                    keyIndex={'work_status'}
                    label={t('LoanApplication.workStatus')}
                    options={workStatus?.options}
                    value={selectedWorkStatus}
                    onChange={value => {
                      setSelectedWorkStatus(value);
                      setSelectedEmploymentSector(null);
                    }}
                  />

                  {watch('work_status') === 'EMPLOYED' && (
                    <SelectField
                      modalLabel="Employment Sector"
                      keyIndex={'employeement_sector'}
                      label={t('LoanApplication.employmentSector')}
                      options={employementSector?.options}
                      value={selectedEmploymentSector}
                      onChange={setSelectedEmploymentSector}
                    />
                  )}

                  {watch('work_status') === 'RETIRED' && (
                    <SelectField
                      modalLabel="Occupation"
                      keyIndex={'occupation'}
                      label={t('LoanApplication.occupation')}
                      value="Retired"
                      disabled={true}
                      options={[{ label: 'Retired', value: 'Retired' }]}
                    />
                  )}

                  {watch('work_status') === 'EMPLOYED' &&
                    watch('employeement_sector') &&
                    (watch('employeement_sector') === '3' ? (
                      <SelectField
                        modalLabel="Rank"
                        keyIndex={'rank'}
                        label={t('Rank')}
                        options={rankOption?.options}
                      />
                    ) : (
                      <SelectField
                        modalLabel="Occupation"
                        keyIndex={'occupation'}
                        label={t('LoanApplication.occupation')}
                        options={occupation?.options}
                      />
                    ))}
                </View>
              </View>
            }

            <Spacing height={10} />
          </View>
        </View>
        <Spacing height={10} />
      </ScrollView>
      <View style={styles.footer}>
        <CustomButton
          title="Cancel"
          onPress={handleBack}
          transparent
          style={styles.button}
        />
        <CustomButton
          title="Continue"
          onPress={handleSubmit(submitDetails)}
          style={styles.button}
        />
      </View>
    </View>
  );
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    padding: 16,
  },
  column: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
    marginBottom: DimensionConstants.eight,
  },
  rowAligned: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textLabel: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
  },
  inputWrapper: {
    flex: 0.5,
    alignItems: 'flex-end',
  },
  smallInputWrapper: {
    width: 60,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallInput: {
    width: 60,
    height: 6,
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  column2: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: '#0000001A',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 12,
    marginTop: 10,
  },
  column3: {},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  row2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row3: {},
  row4: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
  },
  row5: {
    marginBottom: 12,
  },
  row6: {
    marginBottom: 12,
  },
  row7: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text2: {
    fontSize: 16,
    color: '#555555',
  },
  text4: {
    fontSize: 14,
    color: '#444444',
    fontWeight: '500',
  },
  text6: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '600',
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
    paddingBottom: DimensionConstants.fortyEight,
  },
});

export default PersonalInformation;
