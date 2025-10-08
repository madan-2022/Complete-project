import React, { useState } from 'react';
import { View, Text, SafeAreaView, FlatList, StyleSheet } from 'react-native';
import BottomSheetModal from '../../../../../components/bottomSheetModal';
import CustomButton from '../../../../../components/CustomButton';
import HeaderImage from '../../../../../components/HeaderImage';
import Spacing from '../../../../../components/Spacing';
import Support from '../../support/support';
import UnAuthHeader from '../../unAuthHeader';
import SearchBox from '../../SearchBox/SearchBox';
import Accordion from '../../Accordian';
import { t } from 'i18next';

const faqs = [
  {
    question: t('faq.what_are_dufaa_products'),
    answer: t('faq.what_are_dufaa_products_answer'),
  },
  {
    question: t('faq.are_dufaa_products_sharia_compliant'),
    answer: t('faq.are_dufaa_products_sharia_compliant_answer'),
  },
  {
    question: t('faq.who_is_eligible_topup_finance'),
    answer: t('faq.who_is_eligible_topup_finance_answer'),
  },
  {
    question: t('faq.max_min_amount_tenure_topup'),
    answer: t('faq.max_min_amount_tenure_topup_answer'),
  },
  {
    question: t('faq.profit_rate_personal_finance'),
    answer: t('faq.profit_rate_personal_finance_answer'),
  },
  {
    question: t('faq.how_are_installments_paid'),
    answer: t('faq.how_are_installments_paid_answer'),
  },
];

const FAQScreen = () => {
  const [search, setSearch] = useState('');

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(search.toLowerCase()),
  );

  const [showSignInMethodModal, setShowSignInMethodModal] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <HeaderImage />
      <UnAuthHeader queryNot={false} title="FAQ" isBack />
      {/* <Spacing height={50} /> */}
      <Text style={styles.subtext}>{t('Help-Support.FAQ')}</Text>

      <SearchBox
        placeholder={t('Help-Support.SearchFAQ')}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredFaqs}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Accordion title={item.question}>{item.answer}</Accordion>
        )}
        showsVerticalScrollIndicator={false}
      />

      <CustomButton
        title={t('Help-Support.NeedHelp')}
        onPress={() => setShowSignInMethodModal(true)}
        style={{
          marginTop: 20,
          alignSelf: 'center',
          width: 200,
        }}
      />

      <BottomSheetModal
        visible={showSignInMethodModal}
        onClose={() => setShowSignInMethodModal(false)}
        height={450}
      >
        <Support />
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default FAQScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 16,
    // paddingTop: 24,
  },
  heading: {
    fontFamily: 'Barlow',
    fontWeight: '600',
    fontSize: 20,
    lineHeight: 24,
    textAlign: 'center',
    color: '#000',
    marginBottom: 12,
  },
  subtext: {
    fontFamily: 'Barlow',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 20,
    color: '#333',
    textAlign: 'left',
    marginBottom: 16,
  },
});
