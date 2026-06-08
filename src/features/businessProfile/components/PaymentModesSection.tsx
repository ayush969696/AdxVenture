import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type PaymentModesSectionProps = {
  profile: BusinessProfile;
};

export function PaymentModesSection({profile}: PaymentModesSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.paymentModesTitle}</Text>
        <View style={styles.headingLine} />
      </View>

      <Text style={styles.intro}>{profile.paymentModesIntro}</Text>

      <View style={styles.list}>
        {profile.paymentModes.map(paymentMode => (
          <View key={paymentMode.label} style={styles.paymentRow}>
            <View style={styles.iconBox}>
              <SvgIcon name={paymentMode.icon} size={scale(26)} color="#3F3F3F" />
            </View>
            <Text style={styles.paymentText}>{paymentMode.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(14),
    paddingBottom: verticalScale(28),
  },
  headingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(14),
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
    height: 1,
  },
  intro: {
    color: '#050505',
    fontSize: moderateScale(15),
    fontWeight: '400',
    lineHeight: moderateScale(27),
    marginBottom: verticalScale(15),
  },
  list: {
    gap: verticalScale(18),
  },
  paymentRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(34),
  },
  paymentText: {
    color: '#050505',
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: '500',
    lineHeight: moderateScale(25),
    marginLeft: scale(8),
  },
});
