export type TravelType = 'leisure' | 'business' | 'adventure' | 'cultural' | 'culinary' | 'shopping';
export type Duration = '1-2' | '3-4' | '5-7' | '7+';
export type Budget = 'budget' | 'moderate' | 'luxury';
export type TravelGroup = 'solo' | 'couple' | 'family' | 'group';
export type TourStyle = 'guided' | 'free-easy' | 'mixed';

export interface TravelPreferences {
  travelType: TravelType[];
  duration: Duration;
  budget: Budget;
  travelGroup: TravelGroup;
  tourStyle: TourStyle;
  interests: string[];
  specialRequirements: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  matchScore: number;
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  duration: string;
  tips: string;
  icon: string;
  bookingUrl?: string;
}

export interface DayItinerary {
  day: number;
  theme: string;
  morning: Activity;
  afternoon: Activity;
  night: Activity;
}
