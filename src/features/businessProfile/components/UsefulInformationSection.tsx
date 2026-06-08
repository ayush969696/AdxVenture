import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type UsefulInformationSectionProps = {
  profile: BusinessProfile;
};

export function UsefulInformationSection({profile}: UsefulInformationSectionProps) {
  return (
    <View style={styles.shell}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <SvgIcon name="usefulInfo" size={scale(40)} color="#050505" />
          <Text style={styles.title}>{profile.usefulInformationTitle}</Text>
        </View>

        <View style={styles.list}>
          {profile.usefulInformation.map((item, index) => (
            <Text key={item} style={styles.item}>
              {index + 1}. {item}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(0),
    marginHorizontal: verticalScale(18),
    paddingBottom: verticalScale(24),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EBEF',
    borderRadius: scale(5),
    borderWidth: 1,
    paddingHorizontal: scale(14),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(14),
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(23),
  },
  title: {
    color: '#050505',
    fontSize: moderateScale(20),
    fontWeight: '700',
    lineHeight: moderateScale(29),
    marginLeft: scale(22),
  },
  list: {
    gap: verticalScale(6),
  },
  item: {
    color: '#374151',
    fontSize: moderateScale(13),
    fontWeight: '400',
    lineHeight: moderateScale(20),
  },
});
