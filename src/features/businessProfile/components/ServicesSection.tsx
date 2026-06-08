import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type ServicesSectionProps = {
  profile: BusinessProfile;
};

export function ServicesSection({profile}: ServicesSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.servicesTitle}</Text>
        <View style={styles.headingLine} />
      </View>

      <Text style={styles.intro}>{profile.servicesIntro}</Text>

      <View style={styles.list}>
        {profile.services.map(service => (
          <View key={service} style={styles.serviceRow}>
            <SvgIcon
              name="serviceCheck"
              size={scale(22)}
              color="#FF6A1A"
              secondaryColor="#FFE8DB"
            />
            <Text style={styles.serviceText}>{service}</Text>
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
    marginBottom: verticalScale(13),
  },
  list: {
    gap: verticalScale(17),
  },
  serviceRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  serviceText: {
    color: '#050505',
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: '500',
    lineHeight: moderateScale(25),
    marginLeft: scale(10),
  },
});
