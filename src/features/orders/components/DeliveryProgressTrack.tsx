import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTheme } from '../../../context/ThemeContext';

interface DeliveryProgressTrackProps {
  /** 0 = order just placed (at restaurant), 1 = delivered (at your door). */
  progress: number;
}

const TRACK_HEIGHT = 6;
const DOT_SIZE = 30;

export function DeliveryProgressTrack({ progress }: DeliveryProgressTrackProps) {
  const { colors, radii } = useTheme();
  const animatedProgress = useSharedValue(progress);
  const [trackWidth, setTrackWidth] = React.useState(0);

  useEffect(() => {
    animatedProgress.value = withTiming(progress, { duration: 900 });
  }, [progress, animatedProgress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${animatedProgress.value * 100}%`,
  }));

  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: animatedProgress.value * Math.max(trackWidth - DOT_SIZE, 0) }],
  }));

  return (
    <View style={{ paddingVertical: 18 }}>
      <View
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        style={{
          height: TRACK_HEIGHT,
          borderRadius: TRACK_HEIGHT / 2,
          backgroundColor: colors.surfaceElevated,
          overflow: 'hidden',
        }}
      >
        <Animated.View style={[{ height: '100%', backgroundColor: colors.primary, borderRadius: TRACK_HEIGHT / 2 }, fillStyle]} />
      </View>

      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            width: DOT_SIZE,
            height: DOT_SIZE,
            borderRadius: DOT_SIZE / 2,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 3,
            borderColor: colors.surface,
          },
          dotStyle,
        ]}
      >
        <Ionicons name="bicycle" size={15} color={colors.onPrimary} />
      </Animated.View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Ionicons name="restaurant" size={16} color={colors.textTertiary} />
        <Ionicons name="home" size={16} color={colors.textTertiary} />
      </View>
    </View>
  );
}
