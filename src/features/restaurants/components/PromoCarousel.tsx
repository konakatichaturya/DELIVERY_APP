import React, { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { Text } from '../../../design-system/Text';
import { promotions, Promotion } from '../api/promotions';

const AUTO_ADVANCE_MS = 4000;

export function PromoCarousel() {
  const { spacing, radii } = useTheme();
  const { width: windowWidth } = useWindowDimensions();
  const cardWidth = windowWidth - spacing.lg * 2;

  const listRef = useRef<FlatList<Promotion>>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = (indexRef.current + 1) % promotions.length;
      listRef.current?.scrollToOffset({ offset: next * cardWidth, animated: true });
      indexRef.current = next;
      setIndex(next);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [cardWidth]);

  const handleMomentumEnd = (offsetX: number) => {
    const next = Math.round(offsetX / cardWidth);
    indexRef.current = next;
    setIndex(next);
  };

  return (
    <View style={{ marginBottom: spacing.md }}>
      <FlatList
        ref={listRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        data={promotions}
        keyExtractor={(item) => item.id}
        snapToInterval={cardWidth}
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => handleMomentumEnd(e.nativeEvent.contentOffset.x)}
        renderItem={({ item }) => (
          <ImageBackground
            source={{ uri: item.imageUrl }}
            style={{ width: cardWidth, height: 176, borderRadius: radii.lg, overflow: 'hidden' }}
            imageStyle={{ borderRadius: radii.lg }}
          >
            <LinearGradient
              colors={['rgba(15,15,20,0.78)', 'rgba(15,15,20,0.35)', 'transparent']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ flex: 1, padding: spacing.xl, justifyContent: 'center', gap: 6 }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: spacing.md,
                  right: spacing.md,
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: 'rgba(255,255,255,0.22)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={item.icon} size={24} color="#fff" />
              </View>
              <Text variant="display" color="inverse" style={{ maxWidth: '65%' }}>
                {item.title}
              </Text>
              <Text variant="bodyLarge" color="inverse" style={{ opacity: 0.95, maxWidth: '65%' }}>
                {item.subtitle}
              </Text>
            </LinearGradient>
          </ImageBackground>
        )}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: spacing.sm }}>
        {promotions.map((item, i) => (
          <View
            key={item.id}
            style={{
              width: i === index ? 16 : 6,
              height: 6,
              borderRadius: 3,
              backgroundColor: i === index ? '#FF5A36' : '#E5E5EA',
            }}
          />
        ))}
      </View>
    </View>
  );
}
