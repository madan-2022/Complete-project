import React from 'react';
import { View, ViewStyle, Image } from 'react-native';
import CustomText from '../../../../components/CustomText';
import { RootState } from '../../../../redux/Store';
import { useSelector } from 'react-redux';
import { ImageConstants } from '../../../../constants/ImageConstants';
import { DimensionConstants } from '../../../../constants/DimensionConstants';
import { t } from 'i18next';

export const AmountProgressLabel = {
  PaidAmount: t('dashboard-screen.PaidAmount'),
  OutstandingAmount: t('dashboard-screen.NextPayment'),
  OverduePayment: t('dashboard-screen.OverduePayment'),
  Progress: t('dashboard-screen.Progress'),
} as const;

export type AmountProgressLabelType =
  (typeof AmountProgressLabel)[keyof typeof AmountProgressLabel];

type AmountProgressItemProps = {
  label: AmountProgressLabelType;
  paid: number;
  total: number;
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
};

const AmountProgressItem: React.FC<AmountProgressItemProps> = ({
  label,
  paid,
  total,
  icon,
  containerStyle,
}) => {
  const theme = useSelector((s: RootState) => s.theme.theme);
  const isOverdue = label === AmountProgressLabel.OverduePayment;
  const red = '#C60000';

  const amountText = `${paid.toLocaleString()} of ${total.toLocaleString(
    undefined,
    {
      minimumFractionDigits: 2,
    },
  )}`;

  return (
    <View
      style={[containerStyle, { marginVertical: DimensionConstants?.five }]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {icon && <View style={{ marginRight: 4 }}>{icon}</View>}
        <CustomText h14 color={isOverdue ? red : theme?.grayText}>
          {label}
        </CustomText>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={ImageConstants.CurrencyLogo}
          style={{
            width: 12,
            height: 12,
            marginRight: 2,
            tintColor: isOverdue ? red : undefined,
          }}
          resizeMode="contain"
        />
        <CustomText
          h14
          color={isOverdue ? red : theme?.primaryTextColor}
          h14Style={{ fontWeight: '700' }}
        >
          {amountText}
        </CustomText>
      </View>
    </View>
  );
};

type AmountProgressProps = {
  data: AmountProgressItemProps[];
  style?: ViewStyle;
};

const AmountProgress: React.FC<AmountProgressProps> = ({ data, style }) => (
  <View style={style}>
    {data.map((item, index) => {
      if (
        item.label === AmountProgressLabel.OverduePayment &&
        (item.total ?? 0) === 0
      ) {
        return null;
      }
      return <AmountProgressItem key={index} {...item} />;
    })}
  </View>
);

export default AmountProgress;
