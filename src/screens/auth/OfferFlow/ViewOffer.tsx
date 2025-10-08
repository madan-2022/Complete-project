import React, { useState } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

import MainContainer from '../../../components/MainContainer/MainContainer';
import LoanApplicationHeader from '../LoanApplicationFlow/loadApplicationHeader';
import LoanSummaryLine from './LoanSummaryLine';
import CustomText from '../../../components/CustomText';
import BankAlBiladLogoGrey from '../../../assets/images/bankAlBiladlogoGrey';

import { ImageConstants } from '../../../constants/ImageConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { RootState } from '../../../redux/Store';

import SummaryRow from './SummaryRow';
import { useNavigation } from '@react-navigation/native';
import TickIcon from '../../../assets/icons/TickIcon';
import BottomSheetModal from '../../../components/bottomSheetModal';
import CustomButton from '../../../components/CustomButton';
import globalStyle from '../../../components/globalStyle';
import { ColorConstants } from '../../../constants/ColorConstants';
import { useForm } from 'react-hook-form';
import { styles } from './Styling';

const summaryRows = [
  {
    key: 'offer-screens.maximumEligibleAmount',
    value: '14,400',
    currency: true,
    strong: false,
    divider: false,
  },
  {
    key: 'offer-screens.maximumMonthlyInstallment',
    value: '416.94',
    currency: true,
    strong: false,
    divider: true,
  },
  {
    key: 'offer-screens.profitRate',
    value: '7.5%',
    currency: false,
    strong: false,
    divider: false,
  },
  {
    key: 'offer-screens.apr',
    value: '8.1%',
    currency: false,
    strong: false,
    divider: false,
  },
  {
    key: 'offer-screens.totalRepayable',
    value: '24,950',
    currency: true,
    strong: true,
    divider: true,
  },
  {
    key: 'offer-screens.administrativeFeeVat',
    value: '250',
    currency: true,
    strong: false,
    divider: true,
  },
];

const rejectionOptions = [
  'I have a better offer',
  'I changed my mind',
  'I no longer need the finance',
  'reason 4',
  'reason 5',
  'Other',
];

type FormValues = {
  Rejection: string;
};

const ViewOffer = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [step] = useState(4);
  const navigation = useNavigation();
  const { control, watch, setValue, reset } = useForm<FormValues>({
    defaultValues: { Rejection: '' },
  });

  const handleRejeaction = () => {
    Alert.alert(
      'Confirmation',
      'Are you sure you want to reject this offer?',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes', onPress: () => setShowRejectionModal(true) },
      ],
      { cancelable: true },
    );
  };

  return (
    <MainContainer
      scrollable
      headerComponent={
        <LoanApplicationHeader currentStep={step} totalSteps={6} />
      }
      containerStyle={{ backgroundColor: theme?.backgroundColor }}
      contentContainerStyle={{ flexGrow: 1 }}
      primaryButton={{ label: t('offer-screens.SaveExit'), onPress: () => {} }}
      secondaryButton={{ label: t('offer-screens.Accept'), onPress: () => {} }}
    >
      <View style={[styles.card, { backgroundColor: theme?.whiteColor }]}>
        <CustomText h15 color={theme?.darkText}>
          {t('offer-screens.Requestedamount')}
        </CustomText>
        <View style={styles.amountRow}>
          <Image
            source={ImageConstants.CurrencyLogo}
            style={styles.currencyIcon}
            resizeMode="contain"
          />
          <CustomText h26 color={theme?.darkText} h26Style={styles.amountText}>
            {t('14,400')}
          </CustomText>
        </View>

        <LoanSummaryLine
          icon={ImageConstants.CurrencyLogo}
          amountLabel="416.94"
          termMonths={60}
          startDate="22/12/2024"
          endDate="22/12/2029"
          color={theme.primaryTextColor}
          valueColor={theme.darkText}
        />

        <View
          style={[styles.separator, { backgroundColor: theme?.borderColor }]}
        />

        {summaryRows.map((row, idx) => (
          <SummaryRow
            key={idx}
            keyLabel={row.key}
            value={row.value}
            currency={row.currency}
            strong={row.strong}
            showDivider={row.divider}
          />
        ))}

        <TouchableOpacity
          style={styles.tailorButton}
          onPress={() => navigation.navigate('TailorOffer' as never)}
        >
          <Image
            source={ImageConstants.tailorPencil}
            style={styles.tailorIcon}
          />
          <CustomText h14 color={theme?.orangeText}>
            {t('offer-screens.tailorOffer')}
          </CustomText>
        </TouchableOpacity>
      </View>

      <View style={styles.rejectContainer}>
        <TouchableOpacity onPress={handleRejeaction}>
          <CustomText
            h14
            h14Style={styles.rejectText}
            color={theme?.primaryColor}
          >
            {t('offer-screens.rejectOffer')}
          </CustomText>
        </TouchableOpacity>
      </View>

      <BottomSheetModal
        visible={showRejectionModal}
        onClose={() => setShowRejectionModal(false)}
        height={550}
      >
        <CustomText h20 h20Style={styles.modalTitle}>
          Reason for rejection
        </CustomText>

        {rejectionOptions.map((option, index) => {
          const isSelected = watch('Rejection') === option;
          return (
            <Pressable
              key={index}
              onPress={() => setValue('Rejection', option)}
              style={[
                globalStyle.rowSpaceBetween,
                styles.rejectionOption,
                isSelected
                  ? styles.rejectionSelected
                  : styles.rejectionUnselected,
              ]}
            >
              <CustomText
                style={{
                  fontSize: DimensionConstants.sixteen,
                  color: isSelected ? ColorConstants.black : '#555',
                }}
              >
                {option}
              </CustomText>
              {isSelected && (
                <TickIcon
                  color="#FF9900"
                  width={DimensionConstants.sixteen}
                  height={DimensionConstants.fourteen}
                />
              )}
            </Pressable>
          );
        })}

        <CustomButton
          title="Reject"
          onPress={() => {
            setShowRejectionModal(false);
            navigation.navigate('CustomResponseScreen', {
              ImageShow: ImageConstants.SuccessResponseImage,
              heading: 'Top-up finance offer successfully rejected',
              btnText: 'Go Home',
              title: 'Application Status',
              urlTo: 'Dashboard',
            });
          }}
          disabled={!watch('Rejection')}
          style={[
            styles.rejectBtn,
            { backgroundColor: watch('Rejection') ? '#B00020' : '#FFA9A3' },
          ]}
        />

        <CustomButton
          title="Close"
          onPress={() => setShowRejectionModal(false)}
          style={styles.closeBtn}
          textColor="#333"
        />
      </BottomSheetModal>
    </MainContainer>
  );
};

export default ViewOffer;
