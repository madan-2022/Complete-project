import React, { useState } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import Stepper from '../../../../components/CustomerStepper';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import CustomText from '../../../../components/CustomText';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import BackArrow from '../../../../assets/icons/backArrow';
import CustomCentralModal from '../../../../components/CustomCentralModal';

const LoanApplicationHeader = ({
  currentStep,
  totalSteps,
  noStepper = false,
  istitle = '',
  isBackModal = false,
  setStep,
}) => {
  const renderStepContent = step => {
    switch (step) {
      case 1:
        return 'Personal & Employment';
      case 2:
        return 'Expense';
      case 3:
        return 'Income Details';
      case 4:
        return 'View Offer';
      case 6:
        return 'Sign Contract';
      default:
        return null;
    }
  };
  const navigation = useNavigation();
  const [showGoBackPreventModal, setShowGoBackPreventModal] = useState(false);

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => {
              if (currentStep == 1) {
                navigation.goBack();
              } else if(currentStep == 3) {
                if (isBackModal) {
                  setShowGoBackPreventModal(true);
                } 
              }
              else {
                  setStep(currentStep - 1);
                }
            }}
          >
            <View style={styles.leftLogo}>
              <BackArrow />
            </View>
          </TouchableOpacity>
          <CustomText style={styles.headerCustomText}>
            {istitle ? istitle : renderStepContent(currentStep)}
          </CustomText>
          <Image
            source={{
              uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/nhi99h3u_expires_30_days.png',
            }}
            resizeMode="stretch"
            style={styles.rightLogo}
          />
        </View>

        {/* Section title + step info */}
        {!noStepper && (
          <View style={styles.sectionWrapper}>
            <View style={styles.stepInfoRow}>
              <View style={styles.titleRow}>
                <Image
                  source={{
                    uri: 'https://storage.googleapis.com/tagjs-prod.appspot.com/v1/IFx9LFK9HC/0yy0x08v_expires_30_days.png',
                  }}
                  resizeMode="stretch"
                  style={styles.titleIcon}
                />
                <CustomText style={styles.titleCustomText}>
                  Top-up Finance
                </CustomText>
              </View>
              <CustomText style={styles.stepCustomText}>
                {`STEP ${currentStep} / ${totalSteps}`}
              </CustomText>
            </View>

            {/* Stepper */}
            <Stepper currentStep={currentStep} totalSteps={totalSteps} />
          </View>
        )}
      </View>
      <CustomCentralModal
        visible={showGoBackPreventModal}
        onCancel={() => setShowGoBackPreventModal(false)}
        onConfirm={() => {
          setShowGoBackPreventModal(false);
          navigation.navigate('Dashboard' as never);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: DimensionConstants.twenty,
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderBottomRightRadius: DimensionConstants.twentyFour,
    borderBottomLeftRadius: DimensionConstants.twentyFour,
    paddingBottom: DimensionConstants.twelve,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: DimensionConstants.five,
    marginHorizontal: DimensionConstants.ten,
  },
  leftLogo: {
    width: DimensionConstants.fortyTwo,
    height: DimensionConstants.twentyFour,
  },
  rightLogo: {
    width: DimensionConstants.fortyTwo,
    height: DimensionConstants.fortyTwo,
  },
  headerCustomText: {
    color: '#261800',
    fontSize: DimensionConstants.twentyOne,
    fontWeight: 'bold',
  },
  sectionWrapper: {
    marginHorizontal: DimensionConstants.ten,
  },
  stepInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DimensionConstants.eight,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',

    marginRight: DimensionConstants.eight,
  },
  titleIcon: {
    width: DimensionConstants.twentyFour,
    height: DimensionConstants.thirtyFour,
    marginRight: DimensionConstants.eight,
  },
  titleCustomText: {
    color: '#261800',
    fontSize: DimensionConstants.sixteen,
    fontWeight: 'bold',
  },
  stepCustomText: {
    color: '#666666',
    fontSize: DimensionConstants.twelve,
    fontWeight: 'bold',
  },
});

export default LoanApplicationHeader;
