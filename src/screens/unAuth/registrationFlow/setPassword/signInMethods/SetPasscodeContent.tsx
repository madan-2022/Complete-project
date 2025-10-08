import React from 'react';
import { View } from 'react-native';
import { DimensionConstants } from '../../../../../constants/DimensionConstants';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import CustomText from '../../../../../components/CustomText/CustomText';
import Spacing from '../../../../../components/Spacing';
import CustomButton from '../../../../../components/CustomButton';
import SuccessfulCompletion from '../../../../../assets/images/SuccessfulCompletion';
import ShowError from '../../../../../assets/images/ShowError';
import { t } from 'i18next';

type SetPasscodeContentProps = {
  content: string;
  onClose?: () => void;
  isError?: boolean;
};
const SetPasscodeContent: React.FC<SetPasscodeContentProps> = ({
  content,
  onClose,
  isError,
}) => {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      <View style={{ height: '100%', alignItems: 'center' }}>
        {isError ? (
          <ShowError width={200} height={100} />
        ) : (
          <SuccessfulCompletion />
        )}

        <Spacing height={DimensionConstants.twenty} />

        <CustomText
          color={ColorConstants.black}
          style={{ fontWeight: '600', textAlign: 'center' }}
          h22
        >
          {content}
        </CustomText>

        <Spacing height={DimensionConstants.twenty} />

        <CustomButton
          title={t('Common.CLOSE')}
          style={{
            width: DimensionConstants.threeHundredEleven,
            height: DimensionConstants.fiftyTwo,
          }}
          onPress={onClose}
        />
      </View>
    </View>
  );
};

export default SetPasscodeContent;
