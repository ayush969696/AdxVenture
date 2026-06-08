import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type FacilitiesSectionProps = {
  profile: BusinessProfile;
};

export function FacilitiesSection({profile}: FacilitiesSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.facilitiesTitle}</Text>
        <View style={styles.headingLine} />
      </View>

      <Text style={styles.intro}>{profile.facilitiesIntro}</Text>

      <View style={styles.list}>
        {profile.facilities.map(facility => (
          <View key={facility.label} style={styles.facilityRow}>
            <View style={styles.iconBox}>
              <SvgIcon name={facility.icon} size={scale(26)} color="#050505" />
            </View>
            <Text style={styles.facilityText}>{facility.label}</Text>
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
  facilityRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
    width: scale(34),
  },
  facilityText: {
    color: '#050505',
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: '500',
    lineHeight: moderateScale(25),
    marginLeft: scale(8),
  },
});
