import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SvgFromXml} from 'react-native-svg';
import {moderateScale, scale, verticalScale} from '../../helper/Responsive';
import type {BusinessProfile, CustomerReview} from '../types/businessProfile';
import {SvgIcon} from './SvgIcon';

type CustomerReviewsSectionProps = {
  profile: BusinessProfile;
};

const maxRatingCount = 1;

export function CustomerReviewsSection({profile}: CustomerReviewsSectionProps) {
  const reviews = profile.reviews;

  return (
    <View style={styles.shell}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{reviews.title}</Text>

        <View style={styles.summary}>
          <Text style={styles.score}>{reviews.rating.toFixed(1)}</Text>
          <StarRow rating={reviews.rating} size={scale(23)} gap={scale(5)} />
          <Text style={styles.basedOn}>{reviews.basedOnLabel}</Text>

          <View style={styles.breakdown}>
            {reviews.breakdown.map(item => {
              const progress = item.count / maxRatingCount;

              return (
                <View key={item.rating} style={styles.breakdownRow}>
                  <Text style={styles.breakdownNumber}>{item.rating}</Text>
                  <SvgIcon name="star" size={scale(15)} color="#FFC400" />
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, {flex: progress}]} />
                    <View style={{flex: 1 - progress}} />
                  </View>
                  <Text style={styles.breakdownCount}>{item.count}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {reviews.items.map(review => (
          <ReviewItem key={`${review.reviewerName}-${review.dateLabel}`} review={review} />
        ))}
      </View>
    </View>
  );
}

function StarRow({rating, size, gap}: {rating: number; size: number; gap: number}) {
  return (
    <View style={[styles.starsRow, {gap}]}>
      {Array.from({length: 5}).map((_, index) => (
        <SvgIcon
          key={index}
          name="star"
          size={size}
          color={index < rating ? '#FFC400' : '#E6E9EE'}
        />
      ))}
    </View>
  );
}

function ReviewItem({review}: {review: CustomerReview}) {
  return (
    <View style={styles.reviewItem}>
      <GradientAvatar initial={review.reviewerInitial} />

      <View style={styles.reviewBody}>
        <View style={styles.reviewTopRow}>
          <Text style={styles.reviewerName}>{review.reviewerName}</Text>
          <StarRow rating={review.rating} size={scale(18)} gap={scale(4)} />
        </View>

        <View style={styles.dateRow}>
          <SvgIcon name="calendar" size={scale(15)} color="#6B7280" />
          <Text style={styles.dateLabel}>{review.dateLabel}</Text>
        </View>

        <Text style={styles.comment}>{review.comment}</Text>
      </View>
    </View>
  );
}

function GradientAvatar({initial}: {initial: string}) {
  return (
    <View style={styles.avatar}>
      <SvgFromXml
        xml={`
          <svg viewBox="0 0 60 60" fill="none">
            <defs>
              <linearGradient id="avatarGradient" x1="8" y1="6" x2="52" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#5E7BFF"/>
                <stop offset="1" stop-color="#8B2DFF"/>
              </linearGradient>
            </defs>
            <circle cx="30" cy="30" r="30" fill="url(#avatarGradient)"/>
          </svg>
        `}
        width={scale(60)}
        height={scale(60)}
      />
      <Text style={styles.avatarText}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    paddingHorizontal: scale(14),
    paddingBottom: verticalScale(28),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E0E4EA',
    borderRadius: scale(14),
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardTitle: {
    color: '#111827',
    fontSize: moderateScale(26),
    fontWeight: '800',
    lineHeight: moderateScale(32),
    paddingHorizontal: scale(38),
    paddingVertical: verticalScale(25),
  },
  summary: {
    alignItems: 'center',
    backgroundColor: '#FAFBFC',
    borderTopColor: '#E5E8ED',
    borderTopWidth: 1,
    paddingHorizontal: scale(38),
    paddingTop: verticalScale(23),
    paddingBottom: verticalScale(28),
  },
  score: {
    color: '#111827',
    fontSize: moderateScale(45),
    fontWeight: '900',
    lineHeight: moderateScale(54),
  },
  starsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  basedOn: {
    color: '#4B5563',
    fontSize: moderateScale(15),
    fontWeight: '500',
    lineHeight: moderateScale(22),
    marginTop: verticalScale(5),
  },
  breakdown: {
    marginTop: verticalScale(25),
    width: '100%',
  },
  breakdownRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: verticalScale(10),
  },
  breakdownNumber: {
    color: '#4B5563',
    fontSize: moderateScale(15),
    fontWeight: '600',
    lineHeight: moderateScale(20),
    width: scale(16),
  },
  progressTrack: {
    backgroundColor: '#E6E8EC',
    borderRadius: scale(8),
    flex: 1,
    flexDirection: 'row',
    height: verticalScale(10),
    marginHorizontal: scale(12),
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: '#FFC400',
    borderRadius: scale(8),
  },
  breakdownCount: {
    color: '#4B5563',
    fontSize: moderateScale(15),
    fontWeight: '500',
    lineHeight: moderateScale(20),
    textAlign: 'right',
    width: scale(18),
  },
  reviewItem: {
    borderTopColor: '#E5E8ED',
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(30),
  },
  avatar: {
    alignItems: 'center',
    borderRadius: scale(30),
    height: scale(60),
    justifyContent: 'center',
    overflow: 'hidden',
    width: scale(60),
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: moderateScale(21),
    fontWeight: '800',
    position: 'absolute',
  },
  reviewBody: {
    flex: 1,
    marginLeft: scale(18),
  },
  reviewTopRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  reviewerName: {
    color: '#111827',
    flex: 1,
    fontSize: moderateScale(18),
    fontWeight: '800',
    lineHeight: moderateScale(28),
    marginRight: scale(10),
  },
  dateRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: verticalScale(8),
  },
  dateLabel: {
    color: '#6B7280',
    fontSize: moderateScale(14),
    fontWeight: '500',
    lineHeight: moderateScale(20),
    marginLeft: scale(7),
  },
  comment: {
    color: '#374151',
    fontSize: moderateScale(17),
    fontWeight: '500',
    lineHeight: moderateScale(25),
    marginTop: verticalScale(15),
  },
});
