import { StyleSheet } from "react-native";
import { ColorConstants } from "../../../constants/ColorConstants";
import { DimensionConstants } from "../../../constants/DimensionConstants";

export const SeparatorCss = StyleSheet.create({
    container:{
        backgroundColor: ColorConstants.sepaatorColor,
        width:'100%',
        marginVertical:DimensionConstants.eight
    },
    container1:{
        backgroundColor: ColorConstants.dividerColor,
        width:'100%',
        marginVertical:DimensionConstants.two
    },
});