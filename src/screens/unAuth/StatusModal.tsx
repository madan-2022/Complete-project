import React, { useState } from 'react';
import HeaderImage from '../../components/HeaderImage';
import { View } from 'react-native';

import globalStyle from '../../components/globalStyle';
import CustomText from '../../components/CustomText';
import Spacing from '../../components/Spacing';
import CustomButton from '../../components/CustomButton';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import DufaaLogo from '../../assets/images/dufaaLogo';
import UnAuthHeader from './registrationFlow/unAuthHeader';

type StatusRouteProp = RouteProp<RootStackParamList, 'StatusScreen'>;

const StatusModal: React.FC = () => {
  const route = useRoute<StatusRouteProp>();
  const { type, title, subtitle, navigateTo } = route.params || {};

  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      <HeaderImage />
      <View style={{ height: '100%' }}>
        <UnAuthHeader title={title} isBack />

        <View
          style={[
            globalStyle.innerPadding,
            { flex: 1, justifyContent: 'center', marginBottom: 10 },
          ]}
        >
          <View>
            {type === 'success' ? (
              <DufaaLogo width={100} height={100} />
            ) : (
              <DufaaLogo width={100} height={100} />
            )}
            <CustomText h12>{subtitle}</CustomText>
          </View>
        </View>
      </View>
    </View>
  );
};

export default StatusModal;
