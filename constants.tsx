
import React from 'react';
import { ContentCard } from './types';

export const COLORS = {
  primary: '#2D5A27', // Pan-African Green
  accent: '#FFBF00',  // Pan-African Gold
  earth: '#8B4513',   // Earthy Brown
  dark: '#0f172a'
};

export const MOCK_CONTENT: ContentCard[] = [
  {
    id: '1',
    type: 'MUSIC',
    title: 'Afro Vibes Vol. 2',
    artist: 'Tiwa Savage',
    location: 'Lagos',
    image: 'https://picsum.photos/seed/tiwa/400/500',
    likes: '12.4k'
  },
  {
    id: '2',
    type: 'EVENT',
    title: 'Mega Concert Night',
    artist: 'Various Artists',
    location: 'Lagos',
    image: 'https://picsum.photos/seed/concert/400/500',
    likes: '8.2k',
    isBookable: true
  },
  {
    id: '3',
    type: 'COMEDY',
    title: 'Laff Riot',
    artist: 'Basketmouth',
    location: 'Abuja',
    image: 'https://picsum.photos/seed/comedy/400/500',
    likes: '5.9k'
  },
  {
    id: '4',
    type: 'FILM',
    title: 'Nollywood Nights',
    artist: 'Funke Akindele',
    location: 'Lagos',
    image: 'https://picsum.photos/seed/film/400/500',
    likes: '15k'
  }
];

export const GENRES = ['Afrobeat', 'Amapiano', 'Highlife', 'Standup', 'Drama', 'Documentary', 'Bongo Flava'];
export const LOCATIONS = ['Lagos', 'Abuja', 'Accra', 'Johannesburg', 'Nairobi'];
