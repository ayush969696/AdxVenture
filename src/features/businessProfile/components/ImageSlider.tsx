import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import {scale} from '../../helper/Responsive';
import type {SliderImage} from '../types/businessProfile';
import {useImageSlider} from '../hooks/useImageSlider';
import {SvgIcon} from './SvgIcon';

type ImageSliderProps = {
  images: SliderImage[];
};

const HORIZONTAL_MARGIN = scale(9);

export function ImageSlider({images}: ImageSliderProps) {
  const {width} = useWindowDimensions();
  const sliderWidth = width - HORIZONTAL_MARGIN * 2;
  const {goNext, goPrevious, handleMomentumEnd, sliderRef} = useImageSlider({
    imageCount: images.length,
    itemWidth: sliderWidth,
  });

  return (
    <View style={[styles.frame, {width: sliderWidth}]}>
      <ScrollView
        ref={sliderRef}
        horizontal
        pagingEnabled
        bounces={false}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumEnd}
        scrollEventThrottle={16}>
        {images.map(item => (
          <Image
            key={item.id}
            source={item.source}
            style={[styles.image, {width: sliderWidth}]}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        onPress={goPrevious}
        style={[styles.arrowButton, styles.leftArrow]}>
        <SvgIcon name="chevronLeft" size={scale(20)} color="#FFFFFF" />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={goNext}
        style={[styles.arrowButton, styles.rightArrow]}>
        <SvgIcon name="chevronRight" size={scale(20)} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignSelf: 'center',
    aspectRatio: 500 / 272,
    borderColor: '#D7E9E8',
    borderRadius: scale(7),
    borderWidth: 2,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    height: '100%',
  },
  arrowButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(48, 55, 53, 0.78)',
    borderRadius: scale(18),
    height: scale(36),
    justifyContent: 'center',
    marginTop: -scale(18),
    position: 'absolute',
    top: '50%',
    width: scale(36),
  },
  leftArrow: {
    left: scale(24),
  },
  rightArrow: {
    right: scale(15),
  },
});
