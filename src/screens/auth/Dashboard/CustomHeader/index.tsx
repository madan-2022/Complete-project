import React from 'react';
import { View } from 'react-native';

import QueryIcon from '../../../../assets/icons/queryIcon';
import globalStyle from '../../../../components/globalStyle';
import { ColorConstants } from '../../../../constants/ColorConstants';

import LanguageIconBlack from '../../../../assets/icons/LanguageIconBlack';
import { RootState } from '../../../../redux/Store';
import { useSelector } from 'react-redux';
import registerStyle from '../../../unAuth/registrationFlow/registerStyle';
import DuffaLogo from '../../../../assets/icons/DuffaLogo';

export const CustomHeader = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  return (
    <View
      style={[
        registerStyle.headerStyle,
        { backgroundColor: ColorConstants.white },
      ]}
    >
      <View style={globalStyle.rowSpaceBetween}>
        <DuffaLogo />
        <View style={registerStyle.rightSection}>
          <View
            style={{
              marginTop: -15,
            }}
          >
            <QueryIcon color={theme?.grayText} />
          </View>
          <LanguageIconBlack />
        </View>
      </View>
    </View>
  );
};

export default CustomHeader;
