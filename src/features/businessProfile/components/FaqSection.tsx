import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type FaqSectionProps = {
  profile: BusinessProfile;
};

export function FaqSection({profile}: FaqSectionProps) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.faqTitle}</Text>
        <View style={styles.headingLine} />
      </View>

      <View style={styles.faqList}>
        {profile.faqs.map(faq => {
          const isOpen = openQuestion === faq.question;

          return (
            <View key={faq.question} style={styles.faqItem}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setOpenQuestion(isOpen ? null : faq.question)}
                style={styles.faqRow}>
                <Text style={styles.question}>{faq.question}</Text>
                <View style={[styles.chevronBox, isOpen && styles.chevronOpen]}>
                  <SvgIcon name="chevronDown" size={scale(19)} color="#9AA2AE" />
                </View>
              </Pressable>

              {isOpen ? <Text style={styles.answer}>{faq.answer}</Text> : null}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(14),
    paddingBottom: verticalScale(20),
  },
  headingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(17),
  },
  heading: {
    color: '#050505',
    fontSize: moderateScale(16),
    fontWeight: '800',
    lineHeight: moderateScale(25),
    marginRight: scale(14),
  },
  headingLine: {
    backgroundColor: '#D8DDE3',
    flex: 1,
    height: 0.8,
  },
  faqList: {
    borderBottomColor: '#EEF1F4',
    borderBottomWidth: 1,
  },
  faqItem: {
    borderTopColor: '#EEF1F4',
    borderTopWidth: 1,
  },
  faqRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: verticalScale(61),
    paddingVertical: verticalScale(12),
  },
  question: {
    color: '#1F2937',
    flex: 1,
    fontSize: moderateScale(15),
    fontWeight: '700',
    lineHeight: moderateScale(22),
    paddingRight: scale(12),
  },
  chevronBox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(24),
  },
  chevronOpen: {
    transform: [{rotate: '180deg'}],
  },
  answer: {
    color: '#4B5563',
    fontSize: moderateScale(14),
    fontWeight: '400',
    lineHeight: moderateScale(21),
    paddingBottom: verticalScale(14),
    paddingRight: scale(34),
  },
});
