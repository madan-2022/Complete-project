import React from 'react';
import { View, Image, ViewStyle, ImageSourcePropType } from 'react-native';
import { t } from 'i18next';
import CustomText from '../../../components/CustomText';
import { DimensionConstants } from '../../../constants/DimensionConstants';

interface LoanSummaryLineProps {
  icon: ImageSourcePropType;
  amountLabel: string;
  termMonths: number;
  startDate: string;
  endDate: string;
  color: string;
  valueColor?: string;
  style?: ViewStyle;
  alignRight?: boolean; // ← NEW: set true for right‑aligned text
}

const LoanSummaryLine: React.FC<LoanSummaryLineProps> = ({
  icon,
  amountLabel,
  termMonths,
  startDate,
  endDate,
  color,
  valueColor,
  style,
  alignRight = false,
}) => {
  const base = {
    marginHorizontal: DimensionConstants.five,
    lineHeight: 25,
    textAlign: alignRight ? 'right' : 'left',
  } as const;

  const bold = { fontWeight: '700' };
  const vClr = valueColor ?? color;

  return (
    <View style={[style, alignRight && { alignItems: 'flex-end' }]}>
      <CustomText h14 color={color} h14Style={base}>
        {t('offer-screens.paying')}{' '}
        <Image
          source={icon}
          style={{ height: 16, width: 16 }}
          resizeMode="contain"
        />{' '}
        <CustomText h14 color={vClr} h14Style={bold}>
          {amountLabel}
        </CustomText>{' '}
        {t('offer-screens.monthlyFor')}{' '}
        <CustomText h14 color={vClr} h14Style={bold}>
          {termMonths}
        </CustomText>{' '}
        {t('offer-screens.months')}
      </CustomText>

      <CustomText h14 color={color} h14Style={base}>
        {t('offer-screens.from')}{' '}
        <CustomText h14 color={vClr} h14Style={bold}>
          {startDate}
        </CustomText>{' '}
        {t('offer-screens.to')}{' '}
        <CustomText h14 color={vClr} h14Style={bold}>
          {endDate}
        </CustomText>
      </CustomText>
    </View>
  );
};

export default LoanSummaryLine;
