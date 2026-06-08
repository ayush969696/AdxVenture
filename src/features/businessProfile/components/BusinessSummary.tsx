import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type BusinessSummaryProps = {
  profile: BusinessProfile;
  onViewMapPress?: () => void;
  onViewReviewsPress?: () => void;
};

export function BusinessSummary({
  profile,
  onViewMapPress,
  onViewReviewsPress,
}: BusinessSummaryProps) {
  return (
    <View style={styles.shell}>
      <Text style={styles.title}>{profile.title}</Text>

      <View style={styles.addressRow}>
        <SvgIcon name="pin" size={scale(22)} color="#8D8D8D" />
        <Text style={styles.address}>{profile.address}</Text>
        <Pressable accessibilityRole="link" onPress={onViewMapPress}>
          <Text style={styles.mapLink}>{profile.mapLabel}</Text>
        </Pressable>
      </View>

      <View style={styles.divider} />

      <View style={styles.categoryRow}>
        <View style={styles.categoryIcon}>
          <SvgIcon name="seo" size={scale(40)} />
        </View>
        <Text style={styles.categoryText}>{profile.category}</Text>
        <View style={styles.verifiedBadge}>
          <SvgIcon name="verified" size={scale(17)} color="#FF5A00" />
          <Text style={styles.verifiedText}>{profile.verifiedLabel}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.reviewRow}>
        <View style={styles.ratingPill}>
          <Text style={styles.ratingText}>{profile.rating}</Text>
          <SvgIcon name="star" size={scale(17)} color="#FFFFFF" />
        </View>
        <Text style={styles.reviewText}>{profile.reviewsLabel}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onViewReviewsPress}
          style={styles.reviewButton}>
          <SvgIcon name="star" size={scale(15)} color="#FF5A00" />
          <Text style={styles.reviewButtonText}>View Reviews</Text>
        </Pressable>
      </View>

      <InfoLine iconName="pin" value={profile.location} />
      <InfoLine iconName="eye" value={profile.views} />
      <View style={styles.hoursRow}>
        <SvgIcon name="clock" size={scale(18)} color="#111111" />
        <Text style={styles.hoursLabel}>{profile.businessHoursLabel}</Text>
        <Text style={styles.openText}> {profile.businessHoursStatus}</Text>
        <View style={styles.hoursChevron}>
          <SvgIcon name="chevronDown" size={scale(17)} color="#07152C" />
        </View>
      </View>
    </View>
  );
}

function InfoLine({iconName, value}: {iconName: 'pin' | 'eye'; value: string}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <SvgIcon name={iconName} size={scale(18)} color="#282828" />
      </View>
      <Text style={styles.infoText}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(9),
    paddingTop: verticalScale(13),
  },
  title: {
    color: '#050505',
    fontSize: moderateScale(18),
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: moderateScale(25),
  },
  addressRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(6),
  },
  address: {
    color: '#2F3B52',
    flexShrink: 1,
    fontSize: moderateScale(14),
    fontWeight: '700',
    lineHeight: moderateScale(18),
    marginLeft: scale(5),
  },
  mapLink: {
    color: '#116DF4',
    fontSize: moderateScale(14),
    fontWeight: '900',
    lineHeight: moderateScale(18),
    marginLeft: scale(10),
  },
  divider: {
    backgroundColor: '#E3E5E8',
    height: 1.4,
    marginTop: verticalScale(11),
  },
  categoryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: verticalScale(52),
    paddingVertical: verticalScale(10),
  },
  categoryIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(10),
    width: scale(44),
  },
  categoryText: {
    color: '#030303',
    flex: 1,
    flexShrink: 1,
    fontSize: moderateScale(16),
    fontWeight: '900',
    lineHeight: moderateScale(25),
  },
  verifiedBadge: {
    alignItems: 'center',
    backgroundColor: '#F4F8FF',
    borderRadius: scale(18),
    flexDirection: 'row',
    height: verticalScale(34),
    justifyContent: 'center',
    paddingHorizontal: scale(6),
  },
  verifiedText: {
    color: '#1A1A1A',
    fontSize: moderateScale(13),
    fontWeight: '900',
    lineHeight: moderateScale(17),
    marginLeft: scale(3),
  },
  reviewRow: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingTop: verticalScale(11),
    paddingBottom: verticalScale(7),
  },
  ratingPill: {
    alignItems: 'center',
    backgroundColor: '#3F922D',
    borderRadius: scale(4),
    flexDirection: 'row',
    height: verticalScale(24),
    justifyContent: 'center',
    paddingHorizontal: scale(7),
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: moderateScale(15),
    fontWeight: '800',
    lineHeight: moderateScale(19),
    marginRight: scale(2),
  },
  reviewText: {
    color: '#6D6F78',
    fontSize: moderateScale(16),
    fontWeight: '800',
    lineHeight: moderateScale(21),
    marginLeft: scale(9),
    textDecorationLine: 'underline',
  },
  reviewButton: {
    alignItems: 'center',
    backgroundColor: '#FFF8F4',
    borderRadius: scale(20),
    flexDirection: 'row',
    height: verticalScale(39),
    justifyContent: 'center',
    marginLeft: 'auto',
    paddingHorizontal: scale(15),
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 3,
  },
  reviewButtonText: {
    color: '#FF5A00',
    fontSize: moderateScale(14),
    fontWeight: '900',
    marginLeft: scale(4),
  },
  infoRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(5),
  },
  infoIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(8),
    width: scale(18),
  },
  infoText: {
    color: '#050505',
    fontSize: moderateScale(16),
    fontWeight: '600',
    lineHeight: moderateScale(20),
  },
  hoursRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(6),
  },
  hoursLabel: {
    color: '#050505',
    fontSize: moderateScale(16),
    fontWeight: '600',
    lineHeight: moderateScale(20),
    marginLeft: scale(8),
  },
  openText: {
    color: '#008E3B',
    fontSize: moderateScale(16),
    fontWeight: '600',
    lineHeight: moderateScale(23),
  },
  hoursChevron: {
    marginLeft: scale(5),
  },
});
