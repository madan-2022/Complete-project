import React, {memo} from "react";
import { View } from "react-native";
import { DimensionConstants } from "../../constants/DimensionConstants";

const Saparator = ({style}:any) => {
    return(
        <View style={{height:DimensionConstants.one,...style}}/>
    )
}

export default memo(Saparator)