import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { t } from 'i18next';

import CustomText from '../../../components/CustomText';
import { RootState } from '../../../redux/Store';
import { ImageConstants } from '../../../constants/ImageConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';

export interface SummaryRowProps {
  keyLabel: string;
  value: string;
  currency?: boolean;
  strong?: boolean;
  showDivider?: boolean;
}

const SummaryRow: React.FC<SummaryRowProps> = ({
  keyLabel,
  value,
  currency = false,
  strong = false,
  showDivider = false,
}) => {
  const theme = useSelector((s: RootState) => s.theme.theme);

  return (
    <>
      <View style={styles.row}>
        <CustomText
          h14
          color={theme?.primaryTextColor}
          h15Style={{ marginHorizontal: DimensionConstants.five }}
        >
          {t(keyLabel)}
        </CustomText>

        <View style={styles.right}>
          {currency && (
            <Image
              source={ImageConstants.CurrencyLogo}
              style={styles.icon}
              resizeMode="contain"
            />
          )}
          <CustomText
            {...(strong ? { h16: true } : { h14: true })}
            color={theme?.darkText}
            h14Style={[styles.val14, strong && styles.bold]}
            h16Style={[styles.val16, strong && styles.bold]}
          >
            {t(value)}
          </CustomText>
        </View>
      </View>

      {showDivider && (
        <View
          style={{
            width: '100%',
            height: 0.3,
            backgroundColor: theme.borderColor,
            marginVertical: DimensionConstants.ten,
          }}
        />
      )}
    </>
  );
};

export default SummaryRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants.three,
  },
  right: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 16, height: 16 },
  val14: { fontWeight: '700', marginHorizontal: DimensionConstants.three },
  val16: { fontWeight: '700', marginHorizontal: DimensionConstants.three },
  bold: { fontWeight: '800' },
});
