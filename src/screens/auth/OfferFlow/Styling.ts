import { StyleSheet } from 'react-native';
import { ColorConstants } from '../../../constants/ColorConstants';
import { DimensionConstants } from '../../../constants/DimensionConstants';

export const styles = StyleSheet.create({
  // user Qualifies
  contentWrapper: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants.twenty,
  },

  topBlock: {
    // alignItems: 'flex-start',
  },

  illustration: {
    height: 250,
    width: 250,
    marginRight: '30%',
  },

  centerContent: {
    alignItems: 'center',
    marginTop: DimensionConstants.twenty,
  },

  titleText: {
    marginVertical: DimensionConstants.ten,
    fontWeight: '700',
  },

  // Bottom-aligned logo
  logo: {
    alignSelf: 'center',
  },
  // View offer
  card: {
    borderRadius: DimensionConstants.twenty,
    padding: DimensionConstants.fifteen,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: DimensionConstants.five,
  },
  currencyIcon: {
    height: 20,
    width: 20,
  },
  amountText: {
    fontWeight: '700',
    marginHorizontal: DimensionConstants.five,
  },
  separator: {
    width: '100%',
    height: 0.5,
    marginVertical: DimensionConstants.ten,
  },
  tailorButton: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginVertical: DimensionConstants.fifteen,
  },
  tailorIcon: {
    height: 20,
    width: 20,
  },
  rejectContainer: {
    alignItems: 'center',
    marginTop: DimensionConstants.fifty,
    marginBottom: DimensionConstants.twenty,
  },
  rejectText: {
    textDecorationLine: 'underline',
  },
  modalTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: DimensionConstants.twenty,
    color: ColorConstants.black,
  },
  rejectionOption: {
    paddingVertical: DimensionConstants.fourteen,
    paddingHorizontal: DimensionConstants.ten,
    borderBottomWidth: DimensionConstants.one,
    borderBottomColor: ColorConstants.dividerGray,
  },
  rejectionSelected: {
    backgroundColor: ColorConstants.lightwhite,
  },
  rejectionUnselected: {
    backgroundColor: ColorConstants.iconWithoutSelect,
  },
  rejectBtn: {
    marginTop: DimensionConstants.twenty,
  },
  closeBtn: {
    backgroundColor: '#eee',
    marginTop: DimensionConstants.ten,
  },
  // trailor styles
  summaryRowsContainer: {
    borderRadius: DimensionConstants?.twenty,
    padding: DimensionConstants?.fifteen,
    marginVertical: DimensionConstants?.twenty,
  },
  resetContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: DimensionConstants?.ten,
  },
});
