export type CategoryId =
  | 'animals'
  | 'nature'
  | 'art'
  | 'science'
  | 'food'
  | 'places'
  | 'play';

export interface Category {
  id: CategoryId;
  name: string;
  childLabel: string;
  subLabel: string;
  icon: string;
  bgGradient: string;
  borderTheme: string;
  wondiOutfit: 'safari' | 'ranger' | 'artist' | 'astronaut' | 'chef' | 'knight' | 'superhero';
  characterSvg: string;
}

export interface VisualStep {
  icon: string;
  title: string;
  caption: string;
}

export interface SensoryGuide {
  see: string[];
  hear: string[];
  doOrTouch: string[];
}

export interface ParentInfo {
  officialTitle: string;
  venueName: string;
  address: string;
  city: string;
  childPrice: number;
  adultPrice: number;
  minAge: number;
  maxAge: number;
  durationMinutes: number;
  safetyRating: string; // e.g. "5.0 ★ Certified Child-Safe"
  strollerFriendly: boolean;
  quietRestAreas: boolean;
  restroomsAvailable: boolean;
  snackAllowed: boolean;
  emergencyContact: string;
  availableTimes: string[];
  availableDates: string[];
  providerName: string;
  safetyChecklist: string[];
}

export interface Adventure {
  id: string;
  categoryId: CategoryId;
  title: string;
  childTagline: string;
  heroImage: string;
  accentColor: string;
  bannerColor: string;
  durationShort: string;
  distanceShort: string;
  ageShort: string;
  funBadge: string;
  wondiSpeech: string;
  visualSteps: VisualStep[];
  sensory: SensoryGuide;
  parentInfo: ParentInfo;
  mapCoords: { x: number; y: number }; // percentage on storybook map (0-100)
  mapLandmarkName: string;
  mapIcon: string;
  badgeAwarded: {
    id: string;
    title: string;
    icon: string;
    description: string;
    themeColor: string;
  };
}

export type ScreenView =
  | 'welcome'
  | 'home'
  | 'category'
  | 'detail'
  | 'map'
  | 'my_adventures';

export interface ChildState {
  likedIds: string[];
  approvedIds: string[];
  completedIds: string[];
  earnedBadgeIds: string[];
  currentAdventureId: string | null;
  selectedCategory: CategoryId | null;
  activeScreen: ScreenView;
}
