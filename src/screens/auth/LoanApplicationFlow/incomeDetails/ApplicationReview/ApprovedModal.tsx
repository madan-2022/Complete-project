import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import BottomSheetModal from '../../../../../components/bottomSheetModal';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import CustomText from '../../../../../components/CustomText';
import CustomButton from '../../../../../components/CustomButton';
import GreenApproved from '../../../../../assets/images/GreenApproved'


const ApprovedModal: React.FC = () => {
  const [showSectorModal, setShowSectorModal] = useState(true);

  return (
        <>
            <BottomSheetModal
            visible={showSectorModal}
            onClose={() => setShowSectorModal(false)}
            height={DimensionConstants.fourFifty}>
                <View style={{alignSelf:'center', paddingTop: DimensionConstants.twelve}}>
                    <GreenApproved height={DimensionConstants.oneHundred}/>
                </View>
                <View>
                    <CustomText style={styles.title}>
                    Your application is approved!
                    </CustomText>

                    <CustomText style={styles.subtitle}>
                    We’ve reviewed and approved your application.
                    </CustomText>
                </View>
                <View style={{flex: 1, flexDirection: "column-reverse"}}>
                    <CustomButton title={'Go Home'} style={{backgroundColor:ColorConstants.white, marginBottom: DimensionConstants.fifteen, marginHorizontal: DimensionConstants.fifteen, marginTop: DimensionConstants.five}}></CustomButton>
                    <CustomButton title={'Continue with the application'} style={{backgroundColor:ColorConstants.black, marginHorizontal: DimensionConstants.fifteen, marginBottom:DimensionConstants.five}}></CustomButton>
                </View>
            </BottomSheetModal>
        </>

  );
};

const styles = StyleSheet.create({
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
})
export default ApprovedModal;
