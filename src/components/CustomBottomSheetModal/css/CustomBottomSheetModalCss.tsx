import {StyleSheet} from 'react-native';
import { DimensionConstants } from '../../../constants/DimensionConstants';
import { ColorConstants } from '../../../constants/ColorConstants';

export const CustomBottomSheetModalCss = StyleSheet.create({
    modalOverlay: {
        flex: DimensionConstants.one,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: DimensionConstants.twenty,
        borderTopLeftRadius: DimensionConstants.thirtyTwo,
        borderTopRightRadius: DimensionConstants.thirtyTwo,
        alignItems: 'center',
        position: 'relative', // Ensure the close button is positioned correctly
    },
    divider: {
        width: DimensionConstants.sixty,
        height: DimensionConstants.four,
        backgroundColor: ColorConstants.lightGray, // Light grey color for the divider
        borderRadius: DimensionConstants.two,
        marginBottom: DimensionConstants.ten,
    },
    headerStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginVertical: DimensionConstants.eight,
        marginTop: DimensionConstants.sixteen
    }
});
