import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
  Alert,
  Text,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import CustomText from '../../../../components/CustomText';
import CustomButton from '../../../../components/CustomButton';
import RightSideArrow from '../../../../assets/icons/RightSideArrow';
import { getStyles } from '../Styles/getStyles';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { ColorConstants } from '../../../../constants/ColorConstants';
import { t } from 'i18next';
import MainHomeImage from '../../../../assets/icons/mainHomeImage';
import {
  topUpFinanceData,
  TopUpStatusType,
} from '../../LoanApplicationFlow/loanApplicationStatus/applicationStatus';
import { CommonActions, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomSheetModal from '../../../../components/bottomSheetModal';
import ShowError from '../../../../assets/images/ShowError';
import CreateLoanService from '../../LoanApplicationFlow/CreateLoanService';

interface BannerProps {
  style?: StyleProp<ViewStyle>;
  applicationType?: string;
  extraDescription?: React.ReactNode;
  setIsLoading?: any;
  setActiveStatusModal?: any;
}

const TopUpBanner: React.FC<BannerProps> = ({
  style,
  applicationType,
  extraDescription = '',
  setIsLoading,
  setActiveStatusModal,
}) => {
  const [nationalId, setNationalId] = useState<string | null>(null);
  const [isGuestuser, setIsGuestuser] = useState<boolean>(false);
  const theme = useSelector((s: RootState) => s.theme.theme);
  const s = useMemo(() => getStyles(theme), [theme]);

  useEffect(() => {
    const fetchId = async () => {
      const storedId = await AsyncStorage.getItem('nationalId');
      setNationalId(storedId);
    };
    fetchId();
  }, []);

  const navigation = useNavigation();

  const updatedDetails1 = (status: string | null | undefined) => {
    const normalized = status;
    let displayStatus: TopUpStatusType;

    switch (normalized) {
      case undefined:
      case null:
      case '':
        displayStatus = TopUpStatusType.NewApplication;
        break;
      case 'Restudy':
        displayStatus = TopUpStatusType.Restudy;
        break;
      case 'Pending Doc':
        displayStatus = TopUpStatusType.PendingDoc;
        break;
      case 'Initiation':
        displayStatus = TopUpStatusType.Initiation;
        break;
      case 'Qarar':
        displayStatus = TopUpStatusType.Approved;
        break;
      default:
        displayStatus = TopUpStatusType.InDraft;
    }

    return topUpFinanceData.find(item => item.type === displayStatus);
  };

  const updatedDetails = updatedDetails1(applicationType);
  const colors = ['#DB2323', '#F6B333', '#FF8C00'];

  const fetchDupeData = async () => {
    setIsLoading(true);

    const savedNationalId = await AsyncStorage.getItem('nationalId');

    const userData = await AsyncStorage.getItem('userdetails');
    const updatedUser = await JSON.parse(userData);

    const payload = {
      channelId: 'Mobile',
      transactionID: updatedUser?.transactionId || updatedUser?.trans_ID,
      language: 'EN',
      apiName: 'checkDedupe',
      request: {
        cif: '966500000000',
        nationalID: updatedUser?.national_ID || savedNationalId,
        mobileNumber: updatedUser?.contactNo,
      },
    };
console.log(payload,"skldklskdlksld")
    try {
      const result = await CreateLoanService.chechDupeData(payload);

      if(result?.data?.statusCode === "200" && result?.data?.response?.status ==="Passed"){
        navigation.navigate(updatedDetails.navigateTo);
      }else{
        setActiveStatusModal('FAILED_DEDUPE_ERROR');
      }
      
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);

      setActiveStatusModal('FAILED_DEDUPE_ERROR');
      // const errorMsg =
      //   err?.response?.data?.message ||
      //   'Something went wrong, please try again later';

      // showToast(errorMsg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const statusNode = ({ financeStatus, type }) => {
    switch (financeStatus) {
      case TopUpStatusType.Initiation:
        return (
          <GradientBadge
            colors={['#FFF', '#FFFAF1', '#FFEBC7']}
            text={type}
            textColor={theme.primaryColor}
          />
        );
      case TopUpStatusType.InDraft:
        return (
          <GradientBadge
            colors={['#FFF', '#FFFAF1', '#FFEBC7']}
            text={type}
            textColor={theme.primaryColor}
          />
        );
      case TopUpStatusType.PendingDoc:
        return (
          <GradientBadge
            colors={['#FFF', '#F1FFF2', '#D0F5DA']}
            text={type}
            textColor={ColorConstants.green}
          />
        );
      case TopUpStatusType.Approved:
        return (
          <GradientBadge
            colors={['#FFF', '#F1FFF2', '#D0F5DA']}
            text={type}
            textColor={'#008523'}
          />
        );
      case TopUpStatusType.RequestCall:
        return (
          <TouchableOpacity>
            <CustomText
              h14
              color={theme.primaryColor}
              h14Style={{ textDecorationLine: 'underline' }}
            >
              {t('dashboard-screen.requestCallAgain')}
            </CustomText>
          </TouchableOpacity>
        );
      default:
        return null;
    }
  };

  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[s.banner, s.shadow, style]}
    >
      <View style={s.whiteCard}>
        <View style={s.cardLeft}>
          <CustomText h18 h18Style={s.titleText}>
            {updatedDetails?.title}
          </CustomText>

          <CustomText h14 h14Style={s.subtitleText}>
            {updatedDetails?.message} {extraDescription}
          </CustomText>

          <Text
            style={{
              marginTop: DimensionConstants.six,
            }}
          >
            {statusNode({
              financeStatus: updatedDetails?.type,
              type: updatedDetails?.state,
            })}
          </Text>

          <View>
            {updatedDetails?.navigateTo && (
              <>
                {updatedDetails?.type === 'NEW_APPLICATION' ? (
                  <View style={s.buttonWrapper}>
                    <CustomButton
                      onPress={() => {
                        const shouldFetchData =
                          nationalId && updatedDetails?.navigateTo;
                        if (shouldFetchData) {
                          fetchDupeData();
                        } else {
                          setIsGuestuser(true);
                        }
                      }}
                      title={
                        <View style={s.buttonRow}>
                          <CustomText style={s.buttonText}>
                            {updatedDetails.actionText}
                          </CustomText>
                          <RightSideArrow color={theme.whiteColor} />
                        </View>
                      }
                    />
                  </View>
                ) : (
                  <View style={s.buttonWrapper}>
                    <CustomButton
                      onPress={() => {
                        if (updatedDetails?.type === 'Initiation') {
                          navigation?.navigate('LoanApplication', {
                            isDraft: true,
                          });
                        } else if (nationalId && updatedDetails?.navigateTo) {
                          navigation.navigate(updatedDetails?.navigateTo);
                        } else {
                          setIsGuestuser(true);
                        }
                      }}
                      title={
                        <View style={s.buttonRow}>
                          <CustomText style={s.buttonText}>
                            {updatedDetails.actionText}
                          </CustomText>
                          <RightSideArrow color={theme.whiteColor} />
                        </View>
                      }
                    />
                  </View>
                )}
              </>
            )}
          </View>

          {/* {updatedDetails?.navigateTo && (
            <View style={s.buttonWrapper}>
              <CustomButton
                onPress={fetchDupeData}
                title={
                  <View style={s.buttonRow}>
                    <CustomText style={s.buttonText}>
                      {updatedDetails.actionText}
                    </CustomText>
                    <RightSideArrow color={theme.whiteColor} />
                  </View>
                }
              />
            </View>
          )} */}
        </View>

        <View style={s.imageWrapper}>
          <MainHomeImage />
        </View>
      </View>
      <BottomSheetModal
        visible={isGuestuser}
        onClose={() => setIsGuestuser(false)}
        // height={DimensionConstants.twoHundred}
      >
        <View style={{ alignItems: 'center' }}>
          <ShowError width={200} height={100} />
        </View>
        <CustomText
          h20
          style={{
            fontWeight: '700',
            color: theme?.primaryTextColor,
            textAlign: 'center',
            margin: DimensionConstants.twelve,
          }}
        >
          To apply for personal finance, please sign in or create account
        </CustomText>

        <View style={{ flex: 1 }} />
        <View
          style={{
            marginBottom: DimensionConstants?.five,
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}
        >
          <CustomButton
            title={'Sign In'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
            }}
            onPress={() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'SignIn' }],
                }),
              );
              setIsGuestuser(false);
            }}
          />
          <CustomButton
            title={'Create Account'}
            style={{
              width: '48%',
              backgroundColor: ColorConstants.black,
            }}
            onPress={() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'createAccount' }],
                }),
              );
              setIsGuestuser(false);
            }}
          />
        </View>
      </BottomSheetModal>
    </LinearGradient>
  );
};

export default TopUpBanner;

const GradientBadge = ({
  colors,
  text,
  textColor,
}: {
  colors: string[];
  text: string;
  textColor: string;
}) => (
  <View>
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[base.badge, base.shadow]}
    >
      <CustomText
        style={{
          fontWeight: '600',
          color: textColor,
          textAlign: 'center',
        }}
      >
        {text}
      </CustomText>
    </LinearGradient>
  </View>
);

const base = StyleSheet.create({
  badge: {
    borderRadius: DimensionConstants.twenty,
    paddingHorizontal: DimensionConstants.ten,
    marginTop: DimensionConstants.ten,
    marginBottom: 10,

    paddingVertical: DimensionConstants.six,
    width: Platform.OS === 'ios' ? 160 : 'auto',
    height: Platform.OS === 'ios' ? 48 : 'auto',
  },
  shadow: {
    elevation: 4,
    shadowColor: '#000',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
});
