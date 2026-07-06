import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

interface RestaurantImageCarouselProps {
  images: string[];
  /** Fixed square size in px. When omitted, fills 100% of parent width at a square aspect ratio. */
  size?: number;
  /** How long each image is shown before crossfading to the next. */
  intervalMs?: number;
  /** Pagination dots — worth hiding at small sizes where they'd feel cramped. */
  showDots?: boolean;
  borderRadius?: number;
}

const SWAP_DURATION_MS = 450;

export function RestaurantImageCarousel({
  images,
  size,
  intervalMs = 4000,
  showDots = true,
  borderRadius = 0,
}: RestaurantImageCarouselProps) {
  const gallery = images.length > 0 ? images : [''];
  const [index, setIndex] = useState(0);
  const opacity = useSharedValue(1);
  const floatScale = useSharedValue(1);

  // Continuous gentle Ken-Burns-style "floating" zoom, independent of image swaps.
  useEffect(() => {
    floatScale.value = withRepeat(
      withSequence(
        withTiming(1.07, { duration: 4500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 4500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [floatScale]);

  // Auto-rotate through the gallery with a crossfade.
  useEffect(() => {
    if (gallery.length <= 1) return;

    const timer = setInterval(() => {
      opacity.value = withTiming(0, { duration: SWAP_DURATION_MS });
      const swap = setTimeout(() => {
        setIndex((i) => (i + 1) % gallery.length);
        opacity.value = withTiming(1, { duration: SWAP_DURATION_MS });
      }, SWAP_DURATION_MS);
      return () => clearTimeout(swap);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [gallery.length, intervalMs, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: floatScale.value }],
  }));

  const containerStyle = size ? { width: size, height: size } : { width: '100%' as const, aspectRatio: 1 };

  return (
    <View style={[containerStyle, { overflow: 'hidden', borderRadius }]}>
      <Animated.Image source={{ uri: gallery[index] }} style={[{ width: '100%', height: '100%' }, animatedStyle]} resizeMode="cover" />

      {showDots && gallery.length > 1 && (
        <View style={{ position: 'absolute', bottom: 10, alignSelf: 'center', flexDirection: 'row', gap: 4 }}>
          {gallery.map((_, i) => (
            <View
              key={i}
              style={{
                width: i === index ? 14 : 5,
                height: 5,
                borderRadius: 3,
                backgroundColor: i === index ? '#ffffff' : 'rgba(255,255,255,0.5)',
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
