import React, { useState } from 'react';
import { View, StyleSheet, BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { styles as incomeStyles } from '../incomeDetails';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import CustomRadioButton from '../../../../components/CustomRadioButton';
import CustomText from '../../../../components/CustomText';
import { getCurrencyIcon } from '../../../../utils/utils';
import Spacing from '../../../../components/Spacing';
import CustomButton from '../../../../components/CustomButton';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import CommodityStatus from './commodityStatus';

const CommodityMethod = ({ handleBack }) => {
  const [authorizeDuffa, setAuthorizeDuffa] = useState<
    'first' | 'second' | null
  >(null);
  const [commodityFlag, setCommodityFlag] = useState(false);

  const handleRadioSelect = (option: 'first' | 'second') =>
    setAuthorizeDuffa(option);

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
    <View style={styles.main}>
      <View style={styles.container}>
        <View style={styles.card}>
          <CustomText h16 h16Style={styles.title}>
            Select commodity method
          </CustomText>

          <CustomText h14 h14Style={styles.subtitle}>
            Select commodity method
          </CustomText>

          <View style={styles.rowSpace}>
            <CustomText h14 h14Style={styles.label}>
              Commodity
            </CustomText>
            <CustomText h14 h14Style={styles.value}>
              Platinum
            </CustomText>
          </View>

          <View style={styles.rowSpace}>
            <CustomText h14 h14Style={styles.label}>
              Value
            </CustomText>
            <CustomText h14 h14Style={styles.value}>
              {getCurrencyIcon(14)} 14,400.00
            </CustomText>
          </View>

          <View style={styles.borderTopStyle}>
            <Spacing height={DimensionConstants.twenty} />

            <View style={[incomeStyles.row5, styles.radioRow]}>
              <CustomRadioButton
                onChange={() => handleRadioSelect('first')}
                selected={authorizeDuffa === 'first'}
              />
              <CustomText style={incomeStyles.text3}>
                I authorize DUFAA to sell commodities on my behalf
              </CustomText>
            </View>

            <Spacing height={DimensionConstants.twenty} />

            <View style={[incomeStyles.row5, styles.radioRow]}>
              <CustomRadioButton
                onChange={() => handleRadioSelect('second')}
                selected={authorizeDuffa === 'second'}
              />
              <CustomText style={incomeStyles.text3}>
                I request the delivery of the commodity to me.
              </CustomText>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <CustomButton
          title="Save & Exit"
          style={[styles.button, { backgroundColor: '#F3F3F3' }]}
          textColor="#000"
        />
        <CustomButton
          title="Continue"
          style={styles.button}
          onPress={() => setCommodityFlag(true)}
        />
      </View>

      <BottomSheetModal
        visible={commodityFlag}
        onClose={() => setCommodityFlag(false)}
        height={380}
      >
        <CommodityStatus onClose={() => setCommodityFlag(false)} />
      </BottomSheetModal>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
  },
  container: {
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  title: {
    color: '#0D0D0D',
    fontWeight: '700',
  },
  subtitle: {
    color: '#65554F',
    marginTop: 8,
    marginBottom: 10,
  },
  rowSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  label: {
    color: '#0D0D0D',
  },
  value: {
    color: '#65554F',
    fontWeight: '700',
  },
  borderTopStyle: {
    borderTopColor: '#EEEEEE',
    borderTopWidth: 1,
    marginTop: 20,
  },
  radioRow: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: DimensionConstants.sixteen,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  button: {
    width: '40%',
    borderRadius: DimensionConstants.twentyFour,
    alignItems: 'center',
  },
});

export default CommodityMethod;
