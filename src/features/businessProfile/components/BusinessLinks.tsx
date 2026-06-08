import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';

type BusinessLinksProps = {
  profile: BusinessProfile;
  onReportPress?: () => void;
  onClaimPress?: () => void;
};

export function BusinessLinks({
  profile,
  onReportPress,
  onClaimPress,
}: BusinessLinksProps) {
  return (
    <View style={styles.row}>
      <Pressable accessibilityRole="button" onPress={onReportPress}>
        <Text style={styles.report}>{profile.reportLabel}</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={onClaimPress}>
        <Text style={styles.claim}>{profile.claimLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scale(23),
    paddingTop: verticalScale(14),
    paddingBottom: verticalScale(22),
  },
  report: {
    color: '#FA513E',
    fontSize: moderateScale(12.5),
    fontWeight: '500',
  },
  claim: {
    color: '#777777',
    fontSize: moderateScale(13),
    fontWeight: '500',
  },
});
