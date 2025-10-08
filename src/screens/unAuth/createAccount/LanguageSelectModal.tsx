import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { DimensionConstants, width } from '../../../constants/DimensionConstants';
import CustomText from '../../../components/CustomText';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { t } from 'i18next';
import { handleSelectLanguage } from '../../../utils/languageUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LanguageSelectorModal = ({ isVisible, onClose, style }: any) => {
  const [selectedLang, setSelectedLang] = useState<'en' | 'ar' | null>(null);
  const theme = useSelector((state: RootState) => state.theme.theme);

  // Load saved language on open
  useEffect(() => {
    if (isVisible) {
      (async () => {
        const savedLang = await AsyncStorage.getItem('language');
        if (savedLang === 'en' || savedLang === 'ar') {
          setSelectedLang(savedLang);
        } else {
          setSelectedLang('en'); // default
        }
      })();
    }
  }, [isVisible]);

  const handleSelect = async (lang: 'en' | 'ar') => {
    setSelectedLang(lang);
    await handleSelectLanguage(lang);
    await AsyncStorage.setItem('language', lang);
    onClose(); // Close modal after selection
  };

  return (
    <Modal transparent visible={isVisible} animationType="fade">
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={[styles.positionWrapper, style]}>
              <View style={styles.modalBox}>
                <CustomText style={styles.title} h18 color={theme?.black}>
                  {t('create-account.SelectLanguage')}
                </CustomText>

                {/* English Option */}
                <TouchableOpacity
                  style={styles.optionRow}
                  onPress={() => handleSelect('en')}
                >
                  <CustomText h16 color={theme?.black}>
                    {t('create-account.English')}
                  </CustomText>
                  {selectedLang === 'en' && (
                    <CustomText style={styles.tick}>✓</CustomText>
                  )}
                </TouchableOpacity>

                {/* Arabic Option */}
                <TouchableOpacity
                  style={styles.optionRow}
                  onPress={() => handleSelect('ar')}
                >
                  <CustomText h16 color={theme?.black}>
                    {t('create-account.Arabic')}
                  </CustomText>
                  {selectedLang === 'ar' && (
                    <CustomText style={styles.tick}>✓</CustomText>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default LanguageSelectorModal;

const styles = StyleSheet.create({
  overlay: {
    flex: DimensionConstants?.one,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  positionWrapper: {
    position: 'absolute',
    top: DimensionConstants?.sixty,
    right: DimensionConstants?.ten,
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: DimensionConstants?.twenty,
    borderRadius: DimensionConstants?.ten,
    width: width * 0.6,
    elevation: DimensionConstants?.five,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: DimensionConstants?.fifteen,
    textAlign: 'center',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DimensionConstants?.twelve,
  },
  tick: {
    color: 'green',
  },
});
