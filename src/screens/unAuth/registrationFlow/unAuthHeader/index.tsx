import React, { ReactNode, useEffect } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import globalStyle from '../../../../components/globalStyle';
import CustomText from '../../../../components/CustomText';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import registerStyle from '../registerStyle';
import { useNavigation } from '@react-navigation/native';
import Language from '../../../../assets/icons/language';
import BackArrow from '../../../../assets/icons/backArrow';
import QueryIcon from '../../../../assets/icons/queryIcon';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { ImageConstants } from '../../../../constants/ImageConstants';
import Spacing from '../../../../components/Spacing';
import LanguageIconBlack from '../../../../assets/icons/LanguageIconBlack';
import { t } from 'i18next';

//need to improve this
interface OnboardingHeaderProps {
  isBack?: boolean;
  title?: string;
  hideTitle?: ReactNode;
  showImage?: boolean;
  queryNot?: boolean;
  isSkip?: boolean;
  isQuery?: boolean;
  showLanguageIcon?: boolean; // added
  ScreenName?: string;
  languageOnPress?: (event: GestureResponderEvent) => void;
}

export const UnAuthHeader = ({
  isBack = false,
  title = '',
  hideTitle,
  showImage,
  queryNot,
  isSkip,
  onSkipPress,
  ScreenName,
  hideSkip,
  isQuery,
  showLanguageIcon,
  languageOnPress,
}: UnAuthHeaderProps) => {
  const theme = useSelector((state: RootState) => state.theme.theme);

  const navigation = useNavigation();

  if (isSkip) {
    return (
      <View style={[registerStyle.headerStyle, globalStyle.rowSpaceBetween]}>
        <TouchableOpacity onPress={languageOnPress}>
          <LanguageIconBlack color={theme?.primaryColor} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onSkipPress}
          disabled={hideSkip}
          style={{ opacity: hideSkip ? 0 : 1 }}
        >
          <CustomText h16 color={theme?.primaryColor} h16Style={{ top: -10 }}>
            {t('signinMethods.skip')}
          </CustomText>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[registerStyle.headerStyle]}>
      {!showImage ? (
        <View style={globalStyle.rowSpaceBetween}>
          {hideTitle ? (
            hideTitle
          ) : (
            <View>
              <View style={registerStyle.leftSection}>
                {isQuery && <QueryIcon />}
                {isBack && (
                  <TouchableOpacity
                    onPress={() => {
                      if (ScreenName) {
                        navigation.navigate(ScreenName);
                      } else {
                        navigation.goBack();
                      }
                    }}
                    style={registerStyle.backArrowTouch}
                  >
                    <BackArrow />
                  </TouchableOpacity>
                )}
                {title && (
                  <CustomText
                    color={theme?.primaryTextColor}
                    h18
                    h18Style={{ fontWeight: '600' }}
                  >
                    {title}
                  </CustomText>
                )}
              </View>
            </View>
          )}

          <View style={registerStyle.rightSection}>
            {queryNot !== false && (
              <TouchableOpacity onPress={() => navigation.navigate('Support')}>
                <QueryIcon />
              </TouchableOpacity>
            )}
            {/* added */}
            {showLanguageIcon !== false && (
              <TouchableOpacity
                style={{ top: DimensionConstants?.ten }}
                onPress={languageOnPress}
              >
                <LanguageIconBlack color={theme?.primaryColor} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <QueryIcon />
          <LanguageIconBlack color={theme?.primaryColor} />
        </View>
      )}
    </View>
  );
};

export default UnAuthHeader;
