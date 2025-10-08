import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';

import { DimensionConstants } from '../../../../constants/DimensionConstants';
import DownArrowIcon from '../../../../assets/icons/DownArrowIcon';
import Food from '../../../../assets/images/fork';
import BankAlBiladLogoGrey from '../../../../assets/images/bankAlBiladlogoGrey';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../components/CustomButton';
import Spacing from '../../../../components/Spacing';
import { setExpenseDetails } from '../createLoanSlice';
import SimahAuthorizationModal from '../SimahAuthorizationModal';
import { RootState } from '../../../../redux/Store';
import { ImageConstants } from '../../../../constants/ImageConstants';
import ToggleSwitch from '../../Dashboard/components/ToggleSwitch';
import { getCurrencyIcon } from '../../../../utils/utils';
import { yupResolver } from '@hookform/resolvers/yup';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import CustomLoader from '../../../../components/CustomLoader';

const ExpensesComponent = ({ handleNext, handleBack, state }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const expensesDetails = useSelector(
    (state: RootState) => state.createLoan?.loanData?.expense_details,
  );

  const expensesValidationSchema = Yup.object().shape({
    food: Yup.number().min(0, 'Minimum value is 0').required('Required'),
    education: Yup.number().min(0, 'Minimum value is 0').required('Required'),
    healthcare_and_insurance: Yup.number()
      .min(0, 'Minimum value is 0')
      .required('Required'),
    housing: Yup.number().min(0, 'Minimum value is 0').required('Required'),
    transportation: Yup.number()
      .min(0, 'Minimum value is 0')
      .required('Required'),
    communication: Yup.number()
      .min(0, 'Minimum value is 0')
      .required('Required'),
    domestic_worker_wages: Yup.number()
      .min(0, 'Minimum value is 0')
      .required('Required'),
    utilities: Yup.number().min(0, 'Minimum value is 0').required('Required'),
    other_expenses: Yup.number()
      .min(0, 'Minimum value is 0')
      .required('Required'),
  });

  const { control, handleSubmit, setFocus, watch, setValue, reset } =
    useForm<any>({
      defaultValues: {
        food: expensesDetails?.food || 0,
        education: expensesDetails?.education || 0,
        healthcare_and_insurance:
          expensesDetails?.healthcare_and_insurance || 0,
        housing: expensesDetails?.housing || 0,
        transportation: expensesDetails?.transportation || 0,
        communication: expensesDetails?.communication || 0,
        domestic_worker_wages: expensesDetails?.domestic_worker_wages || 0,
        utilities: expensesDetails?.utilities || 0,
        other_expenses: expensesDetails?.other_expenses || 0,
      },
      mode: 'onChange',
      resolver: yupResolver(expensesValidationSchema),
    });
  const [modalVisible, setModalVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const expenses = [
    {
      key: 'food',
      icon: ImageConstants?.food,
      label: t('expenses.food'),
    },
    {
      key: 'education',
      icon: ImageConstants?.graduation,
      label: t('expenses.education'),
    },
    {
      key: 'healthcare_and_insurance',
      icon: ImageConstants?.heartbeat,
      label: t('expenses.healthcare'),
    },
    {
      key: 'housing',
      icon: ImageConstants?.home,
      label: t('expenses.housing'),
    },
    {
      key: 'transportation',
      icon: ImageConstants?.car,
      label: t('expenses.transportation'),
    },
    {
      key: 'communication',
      icon: ImageConstants?.mobile,
      label: t('expenses.communication'),
    },
    {
      key: 'utilities',
      icon: ImageConstants?.bolt,
      label: t('expenses.utilities'),
    },
    {
      key: 'domestic_worker_wages',
      icon: ImageConstants?.user,
      label: t('expenses.domesticWorker'),
    },
    {
      key: 'other_expenses',
      icon: ImageConstants?.threeDots,
      label: t('expenses.otherExpenses'),
    },
  ];

  const defaultValues = expenses.reduce((acc, expense) => {
    acc[expense.key] = 0;
    return acc;
  }, {});

  const watchedValues = watch();

  const total = Object.values(watchedValues).reduce((sum, value) => {
    return sum + (parseInt(value as string) || 0);
  }, 0);

  const handleResetToDefaults = () => {
    reset(defaultValues);
  };

  const submitDetails = async data => {
    const payload = {
      ...data,
      total_expenses: total,
    };
    try {
      dispatch(setExpenseDetails(payload));
      setModalVisible(true);
    } catch (err) {
      console.log('err', err);
    }
  };
  useFocusEffect(
    React.useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          handleBack();
          return true;
        },
      );

      return () => backHandler.remove();
    }, [handleBack]),
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingHorizontal: 15 }}>
        <ScrollView>
          <Text style={styles.instruction}>
            {t('expenses.reviewInstruction')}
          </Text>

          <View style={styles.expensesBox}>
            <View style={styles.expensesSummary}>
              <Text style={styles.formLabel}>
                {t('expenses.numberOfDependents')}
              </Text>
              <Text style={styles.formLabel}>{state}</Text>
            </View>
          </View>

          <View style={styles.expensesBox}>
            <View style={styles.expensesSummary}>
              <Text style={styles.formLabel}>
                {t('expenses.estimatedTotal')}
              </Text>
              <Text style={styles.formLabel}>
                {getCurrencyIcon(12)} {total.toLocaleString()}
              </Text>
            </View>
            <View style={styles.divider} />

            <TouchableOpacity
              onPress={() => setShowDetails(!showDetails)}
              style={{ alignItems: 'center' }}
            >
              <Text style={styles.toggleDetails}>
                {showDetails ? (
                  <></>
                ) : (
                  <>
                    {t('expenses.viewEditDetails')} <DownArrowIcon />
                  </>
                )}
              </Text>
            </TouchableOpacity>

            {showDetails && (
              <View style={styles.expensesList}>
                {expenses.map((item, index) => (
                  <View style={styles.expenseItem} key={index}>
                    <View style={styles.expenseLabel}>
                      <Image
                        source={item?.icon}
                        resizeMode="contain"
                        style={{ height: 20, width: 20 }}
                      />

                      <Text>{item.label}</Text>
                    </View>
                    <Controller
                      control={control}
                      name={item.key}
                      render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                          style={styles.expenseInput}
                          value={
                            value === 0 || value === '' ? '' : value?.toString()
                          }
                          onBlur={() => {
                            if (value === '' || isNaN(Number(value))) {
                              onChange('0');
                            }
                            onBlur();
                          }}
                          onChangeText={text => {
                            const numericValue = text.replace(/[^0-9]/g, '');
                            onChange(numericValue);
                          }}
                          keyboardType="numeric"
                          placeholder="0"
                        />
                      )}
                    />
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.resetButton}
                  onPress={handleResetToDefaults}
                >
                  <Image
                    source={ImageConstants.switcIcon}
                    style={{
                      height: 12,
                      width: 10,
                      marginRight: DimensionConstants?.ten,
                    }}
                  />
                  <Text style={styles.resetButtonText}>
                    {t('expenses.resetToDefaults')}
                  </Text>
                </TouchableOpacity>
                <View style={styles.divider} />
                <TouchableOpacity
                  onPress={() => setShowDetails(false)}
                  style={{
                    alignItems: 'center',
                    marginTop: DimensionConstants.twelve,
                  }}
                >
                  <Text style={styles.collapseText}>
                    {t('expenses.collapse')} <DownArrowIcon />
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          <Spacing height={0} />

          <View style={styles.poweredLogo}>
            <View style={{ flexDirection: 'row' }}>
              <BankAlBiladLogoGrey />
              <Text style={styles.logoText}>{t('expenses.poweredBy')}</Text>
            </View>
          </View>

          <SimahAuthorizationModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
            onConfirm={handleNext}
          />
        </ScrollView>
      </View>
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

// Styles remain unchanged
const styles = StyleSheet.create({
  instruction: {
    fontSize: DimensionConstants.thirteen,
    marginBottom: DimensionConstants.twelve,
    color: '#555',
  },
  formLabel: {
    color: '#555',
    marginBottom: DimensionConstants.four,
  },
  expensesBox: {
    backgroundColor: '#fff',
    padding: DimensionConstants.sixteen,
    borderRadius: DimensionConstants.ten,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { height: DimensionConstants.one },
    shadowRadius: DimensionConstants.three,
    elevation: 1,
    marginBottom: DimensionConstants.sixteen,
  },
  expensesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DimensionConstants.eight,
  },
  toggleDetails: {
    color: '#e47b00',
    fontSize: DimensionConstants.thirteen,
  },
  expensesList: {
    marginTop: DimensionConstants.twelve,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DimensionConstants.ten,
  },
  expenseLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DimensionConstants.eight,
  },
  expenseInput: {
    width: DimensionConstants.eighty,
    padding: DimensionConstants.six,
    textAlign: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: DimensionConstants.six,
    backgroundColor: 'transparent',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DimensionConstants.twelve,
    justifyContent: 'flex-end',
  },
  resetButtonText: {
    color: '#e47b00',
    fontSize: DimensionConstants.thirteen,
  },
  poweredLogo: {
    alignItems: 'center',
    marginTop: DimensionConstants.twentyFour,
  },
  logoText: {
    fontSize: DimensionConstants.eleven,
    color: '#999',
    margin: DimensionConstants.six,
  },
  divider: {
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
    marginVertical: DimensionConstants.twelve,
  },
  collapseText: {
    color: '#888',
    fontSize: DimensionConstants.thirteen,
  },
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

export default ExpensesComponent;
