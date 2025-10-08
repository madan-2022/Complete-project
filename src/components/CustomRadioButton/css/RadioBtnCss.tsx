import { StyleSheet } from "react-native";
import { DimensionConstants } from "../../../constants/DimensionConstants";
import { ColorConstants } from "../../../constants/ColorConstants";

export const RadioBtnCss = StyleSheet.create({
    container: {
        flex: DimensionConstants.one,
        flexDirection: 'row',
    },
    label: {
        fontSize: DimensionConstants.sixteen,
        marginLeft: DimensionConstants.ten,
    },
    outerCircle: {
        borderWidth: DimensionConstants.two,
        borderColor: ColorConstants.darkgray,
        borderRadius: DimensionConstants.oneHundred,
        height: DimensionConstants.twentyTwo,
        width: DimensionConstants.twentyTwo,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent', // Ensure background is transparent
      },
      innerCircle: {
        backgroundColor: ColorConstants.primaryColor,
        borderRadius: DimensionConstants.oneHundred, // Full radius to make it a circle
        height: DimensionConstants.fourteen,
        width: DimensionConstants.fourteen,
      },
});