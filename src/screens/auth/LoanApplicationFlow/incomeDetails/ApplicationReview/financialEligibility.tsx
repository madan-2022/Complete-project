import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from '../../../../../components/CustomText'
import { ColorConstants } from '../../../../../constants/ColorConstants'
import { DimensionConstants } from '../../../../../constants/DimensionConstants'
import DufaaLogo from '../../../../../assets/icons/DufaaLogo'
import FinEligibilityIcon from './FinEligibilityIcon'
import CustomLoader from '../../../../../components/CustomLoader'

const financialEligibility: React.FC = () => {
  return (
    <View style={styles.container}>
      <CustomLoader visible={false}/>
      <View style={styles.card}>
        <View style={{marginRight:120}}>
            <FinEligibilityIcon height={DimensionConstants.twoHundred} width={DimensionConstants.twoHundred}/>
        </View>
        <CustomText style={styles.title}>
          We're assessing your finance eligibility & amount. 
        </CustomText>

        <CustomText style={styles.subtitle}>
          This may take up to 20 seconds,
please do not exit or close this page.
        </CustomText>
   
      </View>
      <View style={{position:"absolute",bottom:10}}>
           <View style = {{alignItems:"center",justifyContent:"center"}}>
            <DufaaLogo height={DimensionConstants.oneHundred} width={DimensionConstants.oneHundred}/>
        </View>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ColorConstants.white,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DimensionConstants.ten,
  },
  card: {
    // backgroundColor: ColorConstants.white,
    borderRadius: 16,
    paddingVertical: DimensionConstants.twentyFive,
    paddingHorizontal: DimensionConstants.thirty,
    alignItems: 'center',
    // elevation: 2
  },
  icon: {
    marginBottom: DimensionConstants.twenty,
  },
  title: {
    fontSize: 25,
    fontWeight: '600',
    color: ColorConstants.black,
    textAlign: 'center',
    margin: DimensionConstants.twelve,
  },
  subtitle: {
    fontSize: 14,
    color: ColorConstants.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default financialEligibility;
