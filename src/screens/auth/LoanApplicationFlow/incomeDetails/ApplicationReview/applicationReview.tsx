import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import CustomText from '../../../../../components/CustomText';
import AppReviewIcon from './AppReviewIcon';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import CustomButton from '../../../../../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { resetLoanData } from '../../createLoanSlice';
import { RootState } from '../../../../../redux/Store';

const ApplicationReview: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const navigateToHome = async () => {
    navigation.navigate('Dashboard' as never);
    dispatch(resetLoanData());
  };

  const applicationNO = useSelector(
    (state: RootState) => state.createLoan.applicationNo,
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <AppReviewIcon style={styles.icon} />

        <CustomText style={styles.title}>
          Your application (No. {applicationNO}) is now under review
        </CustomText>

        <CustomText style={styles.subtitle}>
          Our team will notify you of the result within 48 hours. Meanwhile your
          application will remain under review.
        </CustomText>
      </View>

      <CustomButton
        style={{ width: '100%', bottom: 15, position: 'absolute' }}
        title={'Go Home'}
        onPress={() => navigateToHome()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorConstants.dividerGray,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DimensionConstants.ten,
  },
  card: {
    backgroundColor: ColorConstants.white,
    borderRadius: 16,
    paddingVertical: DimensionConstants.twentyFive,
    paddingHorizontal: DimensionConstants.thirty,
    alignItems: 'center',
    elevation: 2,
  },
  icon: {
    marginBottom: DimensionConstants.twenty,
  },
  title: {
    fontSize: 25,
    fontWeight: '600',
    color: ColorConstants.black,
    textAlign: 'center',
    marginBottom: DimensionConstants.twelve,
  },
  subtitle: {
    fontSize: 14,
    color: ColorConstants.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default ApplicationReview;
