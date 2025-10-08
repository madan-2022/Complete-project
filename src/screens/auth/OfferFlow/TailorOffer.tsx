import React, { useState } from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import { t } from 'i18next';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';

import MainContainer from '../../../components/MainContainer/MainContainer';
import LoanApplicationHeader from '../LoanApplicationFlow/loadApplicationHeader';
import AmountSlider from '../../../components/CustomAmountSlider';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { RootState } from '../../../redux/Store';
import RowInput from '../../../components/CustomRowInput';
import SummaryRow from './SummaryRow';
import LoanSummaryLine from './LoanSummaryLine';
import { ImageConstants } from '../../../constants/ImageConstants';
import Spacing from '../../../components/Spacing';
import CustomText from '../../../components/CustomText';
import { useNavigation } from '@react-navigation/native';
import { styles } from './Styling';

type FormValues = {
  requestAmount: number;
  months: number;
};

const schema = Yup.object({
  requestAmount: Yup.number()
    .required()
    .min(5000, 'Minimum amount is 5,000')
    .max(14400, 'Maximum amount is 14,400'),
  months: Yup.number()
    .required()
    .min(10, 'Minimum months is 10')
    .max(60, 'Maximum months is 60'),
});

const TailorOffer = () => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const [sliderTouched, setSliderTouched] = useState(false);

  const { control, setValue } = useForm<FormValues>({
    defaultValues: { requestAmount: 5000, months: 10 },
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const navigation = useNavigation();
  const textBaseStyle = {
    marginBottom: DimensionConstants?.five,
  };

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

  return (
    <MainContainer
      scrollable
      headerComponent={
        <LoanApplicationHeader
          istitle={t('offer-screens.TailorFinance')}
          noStepper
        />
      }
      containerStyle={{ backgroundColor: theme?.backgroundColor }}
      contentContainerStyle={{ flexGrow: 1 }}
      primaryButton={{
        label: t('offer-screens.confirm'),
        onPress: () => navigation?.goBack(),
      }}
    >
      <View style={{ paddingHorizontal: DimensionConstants.ten }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <CustomText
            h14
            h14Style={textBaseStyle}
            color={theme?.primaryTextColor}
          >
            {'Tailor your '}
          </CustomText>
          <CustomText
            h14
            h14Style={{ ...textBaseStyle, fontWeight: '800' }}
            color={theme?.primaryTextColor}
          >
            {'Requested Amount '}
          </CustomText>
          <CustomText
            h14
            h14Style={textBaseStyle}
            color={theme?.primaryTextColor}
          >
            {'and '}
          </CustomText>
          <CustomText
            h14
            h14Style={{ ...textBaseStyle, fontWeight: '800' }}
            color={theme?.primaryTextColor}
          >
            {'Tenure'}
          </CustomText>
        </View>

        <Card theme={theme}>
          <RowInput<FormValues>
            name="requestAmount"
            showIcon
            min={5000}
            max={14400}
            control={control}
            color={theme.primaryTextColor}
            onValueChange={() => setSliderTouched(true)}
          />
          <Controller
            control={control}
            name="requestAmount"
            render={({ field: { value } }) => (
              <AmountSlider
                min={5000}
                max={14400}
                step={100}
                unit="k"
                value={value}
                onChange={v => {
                  setValue('requestAmount', v);
                  setSliderTouched(true);
                }}
                showSideLabels
              />
            )}
          />
        </Card>

        <Card theme={theme}>
          <RowInput<FormValues>
            name="months"
            label="Months"
            min={10}
            max={60}
            control={control}
            color={theme.primaryTextColor}
            onValueChange={() => setSliderTouched(true)}
          />
          <Controller
            control={control}
            name="months"
            render={({ field: { value } }) => (
              <AmountSlider
                min={10}
                max={60}
                step={1}
                value={value}
                onChange={v => {
                  setValue('months', v);
                  setSliderTouched(true);
                }}
                showSideLabels
              />
            )}
          />
        </Card>

        <TouchableOpacity
          style={{ opacity: sliderTouched ? 1 : 0.4 }}
          disabled={!sliderTouched}
          onPress={() => {
            setValue('requestAmount', 5000);
            setValue('months', 10);
            setSliderTouched(false);
          }}
        >
          <View style={styles.resetContainer}>
            <Image
              source={ImageConstants.switcIcon}
              style={{ height: 12, width: 10 }}
            />
            <Spacing width={6} />
            <Text style={{ color: theme?.orangeText }}>
              {t('offer-screens.ResetOffer')}
            </Text>
          </View>
        </TouchableOpacity>

        <View
          style={[
            styles?.summaryRowsContainer,
            { backgroundColor: theme?.whiteColor },
          ]}
        >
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

          <LoanSummaryLine
            icon={ImageConstants.CurrencyLogo}
            amountLabel="416.94"
            termMonths={60}
            startDate="22/12/2024"
            endDate="22/12/2029"
            color={theme.darkText}
            valueColor={theme.darkText}
            alignRight
          />
        </View>
      </View>
    </MainContainer>
  );
};

export default TailorOffer;

const Card = ({
  children,
  theme,
}: {
  children: React.ReactNode;
  theme: any;
}) => (
  <View
    style={{
      backgroundColor: theme?.whiteColor,
      borderRadius: DimensionConstants.fifteen,
      padding: DimensionConstants.ten,
      marginVertical: DimensionConstants.ten,
    }}
  >
    {children}
  </View>
);
