import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ViewStyle,
  ScrollViewProps,
  Text,
} from 'react-native';

import HeaderImage from '../HeaderImage';
import CustomButton from '../CustomButton';
import { DimensionConstants } from '../../constants/DimensionConstants';
import { RootState } from '../../redux/Store';
import { useSelector } from 'react-redux';
import CustomCheckbox from '../CustomCheckbox';
import { t } from 'i18next';
import CustomText from '../CustomText';

interface ButtonConfig {
  label: string;
  onPress: () => void;
  containerStyle?: ViewStyle;
  isDisabled?: boolean;
}

export interface MainContainerProps {
  isHeaderImage?: boolean;
  headerComponent?: React.ReactNode;
  children: React.ReactNode;
  scrollable?: boolean;
  primaryButton?: ButtonConfig;
  secondaryButton?: ButtonConfig;
  scrollProps?: ScrollViewProps;
  contentContainerStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  bottomFullWidth?: boolean;
  checkboxProps?: {
    name: string;
    control: any;
    value: boolean;
    onValueChange: (val: boolean) => void;
    label: React.ReactNode;
    rules?: any;
  };
}

const MainContainer: React.FC<MainContainerProps> = ({
  isHeaderImage,
  headerComponent,
  children,
  scrollable = false,
  primaryButton,
  secondaryButton,
  scrollProps,
  contentContainerStyle,
  containerStyle,
  bottomFullWidth = false,
  checkboxProps,
}) => {
  const Body = scrollable ? ScrollView : View;
  const bodyProps = scrollable ? scrollProps : undefined;
  const theme = useSelector((s: RootState) => s.theme.theme);

  const twoButtons = primaryButton && secondaryButton;
  const baseBtnStyle: ViewStyle = twoButtons
    ? styles.halfWidth
    : styles.fullWidth;

  const noShadow: ViewStyle = {
    elevation: 0,
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
  };

  return (
    <SafeAreaView style={[styles.safeArea, containerStyle]}>
      {isHeaderImage && <HeaderImage />}
      {headerComponent}

      <View style={styles.paddedContainer}>
        <Body
          showsVerticalScrollIndicator={false}
          {...(bodyProps as object)}
          style={{ flex: 1 }}
          contentContainerStyle={[
            styles.content,
            contentContainerStyle,
            scrollable && styles.scrollGrow,
          ]}
        >
          {children}
        </Body>
      </View>

      {(primaryButton || secondaryButton || checkboxProps) && (
        <View
          style={[
            styles.footerContainer,
            styles.buttonShadow,
            {
              backgroundColor: theme?.whiteColor,
              paddingVertical: DimensionConstants?.fifteen,
              borderTopRightRadius: DimensionConstants?.fifteen,
              borderTopLeftRadius: DimensionConstants?.fifteen,
            },
            bottomFullWidth && styles.bottomPaddingRemove,
          ]}
        >
          {checkboxProps && (
            <View style={styles.checkboxWrapper}>
              <CustomCheckbox
                name={checkboxProps.name}
                control={checkboxProps.control}
                value={checkboxProps.value}
                onValueChange={checkboxProps.onValueChange}
                label={
                  <CustomText
                    style={{
                      color: theme?.lightText,
                      lineHeight: 17,
                    }}
                  >
                    {checkboxProps.label}
                  </CustomText>
                }
                rules={checkboxProps.rules}
              />
            </View>
          )}

          <View style={styles.buttonRow}>
            {primaryButton && (
              <CustomButton
                title={primaryButton.label}
                onPress={primaryButton.onPress}
                style={[
                  baseBtnStyle,
                  primaryButton.containerStyle,
                  twoButtons
                    ? {
                        backgroundColor: theme?.backgroundColor,
                        ...noShadow,
                      }
                    : { backgroundColor: '#000' },
                ]}
                textColor={twoButtons ? '#000' : theme?.whiteColor}
              />
            )}

            {secondaryButton && (
              <CustomButton
                title={secondaryButton.label}
                onPress={secondaryButton.onPress}
                disabled={secondaryButton.isDisabled}
                style={[
                  baseBtnStyle,
                  styles.secondBtnMargin,
                  secondaryButton.containerStyle,
                  { backgroundColor: '#000' },
                ]}
                textColor={
                  secondaryButton.isDisabled ? '#6B5121' : theme?.whiteColor
                }
              />
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default MainContainer;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  paddedContainer: {
    flex: 1,
    paddingHorizontal: DimensionConstants.ten,
  },
  content: {
    flexGrow: 1,
    paddingTop: 24,
  },
  scrollGrow: {
    flexGrow: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomPaddingRemove: {
    paddingHorizontal: 0,
  },
  fullWidth: {
    flex: 1,
  },
  halfWidth: {
    flex: 1,
  },
  secondBtnMargin: {
    marginLeft: 12,
  },
  buttonShadow: {
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 5,
    shadowRadius: 6,
    elevation: 10,
  },
  footerContainer: {
    paddingHorizontal: DimensionConstants.ten,
  },

  checkboxWrapper: {
    marginBottom: DimensionConstants.twenty,
    marginTop: DimensionConstants?.ten,
  },
});
