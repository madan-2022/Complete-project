import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  View,
  ScrollView,
} from 'react-native';
import { onBoardingSlideData } from './SlideData';
import { useTranslation } from 'react-i18next';
import { styles } from './css/OnBoardingCss';
import HeaderImage from '../../../components/HeaderImage';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../../../navigation/types';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import CustomButton from '../../../components/CustomButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UnAuthHeader from '../registrationFlow/unAuthHeader';
import { setIntro } from '../../../redux/LoginSlice';
import { useDispatch } from 'react-redux';
import LanguageSelectorModal from '../createAccount/LanguageSelectModal';
import { DimensionConstants } from '../../../constants/DimensionConstants';

const { width } = Dimensions.get('window');

const OnBoarding: React.FC = () => {
  type NavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'createAccount'
  >;
  const navigation = useNavigation<NavigationProp>();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lanid, setLanId] = useState('');
  const { t } = useTranslation();
  const [isLanguageModal, setIsLanguageModal] = useState(false);

  useEffect(() => {
    const checkLanguage = async () => {
      try {
        const id = await AsyncStorage.getItem('language');
        setLanId(id);
        if (id === 'ar') {
          setCurrentIndex(3);
        }
      } catch (error) {
        console.error('Error getting language from AsyncStorage:', error);
      }
    };

    checkLanguage();
  }, []);

  const flatListRef = useRef<FlatList<any>>(null);
  const isLastSlide = currentIndex === onBoardingSlideData.length - 1;

  const updateCurrentSlideIndex = (
    e: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  };

  const Slide = ({ item }: { item: any }) => (
    <View style={styles.slideContainer}>
      <Image source={item.image} style={[styles.image, item.imageStyle]} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{t(item.title)}</Text>
        <Text style={styles.subtitle}>{t(item.subtitle)}</Text>
      </View>
    </View>
  );
  
  const dispatch = useDispatch();
  
  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem('introCompleted', 'true');
      dispatch(setIntro(true));
    } catch (error) {
      console.error('Error storing onboarding completion:', error);
    }
  };

  const handleCreateAccount = async () => {
    await handleOnboardingComplete();
    // Reset navigation stack to prevent flicker
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'createAccount' }],
      })
    );
  };

  const handleSignIn = async () => {
    await handleOnboardingComplete();
    // Reset navigation stack to prevent flicker
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      })
    );
  };

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <HeaderImage />
        <UnAuthHeader
          isSkip
          showImage={true}
            languageOnPress={() => setIsLanguageModal(!isLanguageModal)}
          isBack
          hideSkip={isLastSlide}
          onSkipPress={() => {
            const lastIndex = onBoardingSlideData.length - 1;
            flatListRef.current?.scrollToIndex({
              index: lastIndex,
              animated: true,
            });
            setCurrentIndex(lastIndex);
          }}
        />

        {lanid === 'ar' ? (
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={require('../../../assets/images/OnboardingBoxImage.png')}
              style={styles.arstaticBackground}
              resizeMode="contain"
            />
          </View>
        ) : (
          <Image
            source={require('../../../assets/images/OnboardingBoxImage.png')}
            style={styles.staticBackground}
            resizeMode="contain"
          />
        )}

        <View style={{ flex: 1 }}>
          <FlatList
            ref={flatListRef}
            data={onBoardingSlideData}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={updateCurrentSlideIndex}
            renderItem={({ item }) => <Slide item={item} />}
            keyExtractor={item => item.id.toString()}
          />

          {/* Pagination Dots */}
          <View style={styles.indicatorContainer}>
            {onBoardingSlideData.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentIndex === index && styles.activeIndicator,
                ]}
              />
            ))}
          </View>

          {(lanid === 'ar' && currentIndex === 0) ||
          (lanid === 'en' && currentIndex === 3) ? (
            <View style={styles.languageButtonsContainer}>
              <View style={styles.languageButtonWrapper}>
                <CustomButton
                  tranparent={true}
                  title={t('onboarding.signIn')}
                  onPress={handleSignIn}
                  style={{ backgroundColor: '#F3F3F3' }}
                  textColor="black"
                />
              </View>
              <View style={styles.languageButtonWrapper}>
                <CustomButton
                  title={t('onboarding.createAccount')}
                  onPress={handleCreateAccount}
                />
              </View>
            </View>
          ) : (
            <View style={styles.nextButtonsContainer}>
              <CustomButton
                title={t('onboarding.next')}
                onPress={() => {
                  const nextIndex = currentIndex + 1;
                  if (nextIndex < onBoardingSlideData.length) {
                    flatListRef.current?.scrollToIndex({
                      index: nextIndex,
                      animated: true,
                    });
                  }
                }}
              />
            </View>
          )}
        </View>
      </View>
         <LanguageSelectorModal
        isVisible={isLanguageModal}
        onClose={() => setIsLanguageModal(false)}
        style={{ top: DimensionConstants?.sixty,
            left: DimensionConstants?.ten,}}
        onSelectLanguage={lang => {
          console.log('Selected language:', lang);
          // You can call i18n.changeLanguage(lang) here
        }}
      />
    </ScrollView>
  );
};

export default OnBoarding;