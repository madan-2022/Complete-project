import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Animated,
  Switch,
  FlatList,
} from 'react-native';
import styles from './css/styles';
import Right from '../../../../../assets/icons/Right';
import CustomText from '../../../../../components/CustomText';
import Spacing from '../../../../../components/Spacing';
import { ColorConstants } from '../../../../../constants/ColorConstants';
import Book from '../../../../../assets/icons/Book';
import Message from '../../../../../assets/icons/Message';
import Sms from '../../../../../assets/icons/Sms';
import Call from '../../../../../assets/icons/Call';
import { useNavigation } from '@react-navigation/native';
import { t } from 'i18next';




const Support: React.FC = ({ value }: any) => {
  const navigation=useNavigation();

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', position: 'relative' }}>
      <View style={{ height: '100%', alignItems: 'center', marginTop: 10 }}>

        <Spacing height={5} />
        <CustomText
          color={ColorConstants.black}
          style={{ fontWeight: 'bold' }}
          h22
        >
          {t('Help-Support.HelpandSupport')}
        </CustomText>

        <Spacing height={8} />

        <TouchableOpacity
        onPress={()=>{navigation.navigate('FAQScreen')}}
          activeOpacity={1}
          style={styles.optionButton}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Book/>
              <Text style={styles.optionText}>{t('Help-Support.FAQText')}</Text>
            </View>
            <Right />
          </View>
        </TouchableOpacity>

        <Spacing height={15} />

        <View style={{ width: '100%', paddingHorizontal: 16, alignItems: 'flex-start' }}>
          <CustomText
            color={ColorConstants.black}
            style={{ fontWeight: 'bold' }}
            h18
          >
            {t("Help-Support.Contact")}
            
          </CustomText>
        </View>

        <Spacing height={15} />
        
        <TouchableOpacity
          activeOpacity={1}
          style={styles.optionButton}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Message/>
              <Text style={styles.optionText}>{t('Help-Support.ChatWithUs')}</Text>
            </View>
            <Right />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={1}
          style={styles.optionButton}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Call/>
              <Text style={styles.optionText}>{t('Help-Support.CallUs')}</Text>
            </View>
            <Text>50 423 5345</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={1}
          style={styles.optionButton}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
            }}
          >
            <View style={{ flexDirection: 'row' }}>
              <Sms/>
              <Text style={styles.optionText}>{t("Help-Support.EmailUs")}</Text>
            </View>
            <Right />
          </View>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default Support;
