
export enum AppView {
  SPLASH = 'SPLASH',
  ONBOARDING = 'ONBOARDING',
  GENRE_SELECT = 'GENRE_SELECT',
  LOCATION_SELECT = 'LOCATION_SELECT',
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  BOOKING = 'BOOKING',
  TICKET_QR = 'TICKET_QR',
  CREATOR_DASHBOARD = 'CREATOR_DASHBOARD',
  CROWDFUNDING = 'CROWDFUNDING',
  BRAND_ANALYTICS = 'BRAND_ANALYTICS',
  PROFILE = 'PROFILE',
  MY_TICKETS = 'MY_TICKETS'
}

export interface ContentCard {
  id: string;
  type: 'MUSIC' | 'COMEDY' | 'FILM' | 'EVENT';
  title: string;
  artist: string;
  location: string;
  image: string;
  likes: string;
  isBookable?: boolean;
}

export interface CreatorStats {
  streams: number;
  tips: number;
  subscribers: number;
}
