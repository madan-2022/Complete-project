import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import registerStyle from '../../../unAuth/registrationFlow/registerStyle'
import { ColorConstants } from '../../../../constants/ColorConstants'
import globalStyle from '../../../../components/globalStyle'
import ThreeLine from '../../../../assets/icons/Three-line.svg'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Stylish from '../../../../assets/icons/Stylish.svg.svg'
import Female from '../../../../assets/icons/Female.svg'
import Search from '../../../../assets/icons/Search.svg'
import Mic from '../../../../assets/icons/Mic.svg'
import { PercentageConstants } from '../../../../constants/DimensionConstants'


const CustomHeader2 = () => {

    const insets = useSafeAreaInsets()

  return (
    <View  style={[
        registerStyle.headerStyle,
        { backgroundColor: "#FDFDFD" ,paddingTop:insets.top },
      ]}>
        <View style={globalStyle.rowSpaceBetween}>
            <ThreeLine/>
            <Stylish/>
            <Female/>


        </View>

       
    </View>
  )
}

export default CustomHeader2


