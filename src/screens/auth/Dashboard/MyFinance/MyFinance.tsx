import { View, Text, StyleSheet, TextInput } from 'react-native'
import React from 'react'
import CustomHeader2 from '../CustomHeader2'
import { DimensionConstants, PercentageConstants } from '../../../../constants/DimensionConstants'
import { ColorConstants } from '../../../../constants/ColorConstants'
import Search from '../../../../assets/icons/Search.svg'
import Mic from '../../../../assets/icons/Mic.svg'

const MyFinance = () => {
  return (
    <View style={{flex:1,backgroundColor:'#FDFDFD'}}>
     <CustomHeader2/>
     <View style={styles.inputContainer}>
      <Search/>
      <TextInput placeholder='Search any product' style={{width:'85%'}}/>
      <Mic/>


     </View>
    </View>
  )
}

export default MyFinance


const styles = StyleSheet.create({
  inputContainer:{
    width:PercentageConstants.ninetyPercent,
    backgroundColor:ColorConstants.white,
    marginHorizontal:'auto',
    paddingHorizontal:DimensionConstants.ten,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    paddingVertical:DimensionConstants.three,
    elevation:2,
    borderRadius:10,
  }
})