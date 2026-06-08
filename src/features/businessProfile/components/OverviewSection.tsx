import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';

type OverviewSectionProps = {
  profile: BusinessProfile;
};

export function OverviewSection({profile}: OverviewSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>{profile.overviewTitle}</Text>
        <View style={styles.headingLine} />
      </View>

      {profile.overviewParagraphs.map(paragraph => (
        <Text key={paragraph.text} style={styles.paragraph}>
          {paragraph.text}
          {paragraph.highlight ? (
            <>
              {' '}
              <Text style={styles.highlight}>{paragraph.highlight}</Text>
            </>
          ) : null}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(14),
    paddingBottom: verticalScale(22),
  },
  headingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(12),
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
  paragraph: {
    color: '#050505',
    fontSize: moderateScale(16),
    fontWeight: '400',
    lineHeight: moderateScale(26),
    marginBottom: verticalScale(18),
  },
  highlight: {
    color: '#FF5A00',
    fontWeight: '800',
  },
});
