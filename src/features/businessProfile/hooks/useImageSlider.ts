import {useCallback, useEffect, useRef, useState} from 'react';
import type {NativeScrollEvent, NativeSyntheticEvent, ScrollView} from 'react-native';

type UseImageSliderParams = {
  imageCount: number;
  itemWidth: number;
  autoPlayMs?: number;
};

export function useImageSlider({
  imageCount,
  itemWidth,
  autoPlayMs = 4500,
}: UseImageSliderParams) {
  const sliderRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      if (!imageCount || !itemWidth) {
        return;
      }

      const normalizedIndex = (nextIndex + imageCount) % imageCount;
      sliderRef.current?.scrollTo({
        x: normalizedIndex * itemWidth,
        animated: true,
      });
      setActiveIndex(normalizedIndex);
    },
    [imageCount, itemWidth],
  );

  const goNext = useCallback(() => {
    scrollToIndex(activeIndex + 1);
  }, [activeIndex, scrollToIndex]);

  const goPrevious = useCallback(() => {
    scrollToIndex(activeIndex - 1);
  }, [activeIndex, scrollToIndex]);

  const handleMomentumEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const nextIndex = Math.round(event.nativeEvent.contentOffset.x / itemWidth);
      setActiveIndex(nextIndex);
    },
    [itemWidth],
  );

  useEffect(() => {
    if (imageCount < 2) {
      return;
    }

    const intervalId = setInterval(() => {
      setActiveIndex(currentIndex => {
        const nextIndex = (currentIndex + 1) % imageCount;
        sliderRef.current?.scrollTo({
          x: nextIndex * itemWidth,
          animated: true,
        });
        return nextIndex;
      });
    }, autoPlayMs);

    return () => clearInterval(intervalId);
  }, [autoPlayMs, imageCount, itemWidth]);

  return {
    activeIndex,
    goNext,
    goPrevious,
    handleMomentumEnd,
    scrollToIndex,
    sliderRef,
  };
}
