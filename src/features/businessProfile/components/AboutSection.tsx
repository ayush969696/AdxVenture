import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';

type AboutSectionProps = {
  profile: BusinessProfile;
};

export function AboutSection({profile}: AboutSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.aboutTitle}</Text>
        <View style={styles.headingLine} />
      </View>
      <Text style={styles.description}>{profile.aboutDescription}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(14),
    paddingBottom: verticalScale(30),
  },
  headingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(10),
  },
  heading: {
    color: '#050505',
    fontSize: moderateScale(16),
    fontWeight: '900',
    lineHeight: moderateScale(25),
    marginRight: scale(11),
  },
  headingLine: {
    backgroundColor: '#D8DDE3',
    flex: 1,
    height: 1,
  },
  description: {
    color: '#050505',
    fontSize: moderateScale(16),
    lineHeight: moderateScale(26),
  },
});
