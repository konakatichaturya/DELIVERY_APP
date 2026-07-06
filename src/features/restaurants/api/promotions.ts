import { Ionicons } from '@expo/vector-icons';

export interface Promotion {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  gradient: [string, string];
  imageUrl: string;
}

export const promotions: Promotion[] = [
  {
    id: 'promo1',
    title: '50% OFF',
    subtitle: 'Up to $10 off your first 3 orders',
    icon: 'pricetag',
    gradient: ['#FF7A50', '#FF3D68'],
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&q=80',
  },
  {
    id: 'promo2',
    title: 'Free Delivery',
    subtitle: 'On orders over $25, this weekend only',
    icon: 'bicycle',
    gradient: ['#4F7CFF', '#7B5CFF'],
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80',
  },
  {
    id: 'promo3',
    title: 'New Arrivals',
    subtitle: 'Try the new Healthy Bowls collection',
    icon: 'leaf',
    gradient: ['#2FB380', '#1E9E77'],
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700&q=80',
  },
  {
    id: 'promo4',
    title: 'Refer a Friend',
    subtitle: 'Give $5, get $5 on their first order',
    icon: 'gift',
    gradient: ['#dacde8', '#FF5CB4'],
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700&q=80',
  },
];
