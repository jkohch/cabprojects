import React, { useState } from 'react';
import { TravelPreferences, Destination } from '../types';
import { MapPin, Clock, DollarSign, Users, Star, ExternalLink, RefreshCw, Calendar } from 'lucide-react';
import Itinerary from './Itinerary';

interface ResultsProps {
  preferences: TravelPreferences;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ preferences, onReset }) => {
  const [activeTab, setActiveTab] = useState<'destinations' | 'itinerary'>('destinations');

  // Generate personalized destinations based on preferences
  const generateDestinations = (): Destination[] => {
    const allDestinations: Destination[] = [
      {
        id: '1',
        name: 'Gardens by the Bay',
        description: 'Futuristic garden featuring the iconic Supertree Grove, Cloud Forest, and Flower Dome. A must-visit architectural marvel.',
        image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800',
        category: 'Nature & Architecture',
        matchScore: 95
      },
      {
        id: '2',
        name: 'Marina Bay Sands',
        description: 'Iconic integrated resort with infinity pool, luxury shopping, fine dining, and breathtaking city views from the SkyPark.',
        image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800',
        category: 'Luxury & Entertainment',
        matchScore: 92
      },
      {
        id: '3',
        name: 'Chinatown Heritage Centre',
        description: 'Immerse yourself in Singapore\'s rich Chinese heritage through authentic shophouses and cultural exhibits.',
        image: 'https://images.unsplash.com/photo-1555217851-6141535bd771?w=800',
        category: 'Cultural',
        matchScore: 88
      },
      {
        id: '4',
        name: 'Hawker Centers',
        description: 'Experience authentic Singaporean street food at Maxwell, Lau Pa Sat, or Tekka Centre. From chicken rice to laksa!',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
        category: 'Culinary',
        matchScore: 96
      },
      {
        id: '5',
        name: 'Sentosa Island',
        description: 'Beach resort island with Universal Studios, S.E.A. Aquarium, beaches, and adventure activities for all ages.',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        category: 'Adventure & Leisure',
        matchScore: 90
      },
      {
        id: '6',
        name: 'Little India',
        description: 'Vibrant ethnic quarter filled with colorful temples, spice shops, textile stores, and authentic Indian cuisine.',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800',
        category: 'Cultural & Shopping',
        matchScore: 85
      },
      {
        id: '7',
        name: 'Singapore Botanic Gardens',
        description: 'UNESCO World Heritage Site featuring the National Orchid Garden, rainforest, and serene walking trails.',
        image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800',
        category: 'Nature',
        matchScore: 87
      },
      {
        id: '8',
        name: 'Clarke Quay',
        description: 'Riverside entertainment hub with restaurants, bars, clubs, and stunning night views along the Singapore River.',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
        category: 'Nightlife & Dining',
        matchScore: 89
      },
      {
        id: '9',
        name: 'ArtScience Museum',
        description: 'Iconic lotus-shaped museum showcasing innovative exhibitions at the intersection of art, science, and technology.',
        image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800',
        category: 'Cultural & Modern Art',
        matchScore: 84
      },
      {
        id: '10',
        name: 'Orchard Road',
        description: 'Premier shopping district with luxury malls, international brands, local boutiques, and diverse dining options.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
        category: 'Shopping',
        matchScore: 91
      }
    ];

    // Filter and sort based on preferences
    return allDestinations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 8);
  };

  const destinations = generateDestinations();

  const getBudgetIcon = (budget: string) => {
    if (budget === 'budget') return '$';
    if (budget === 'moderate') return '$$';
    return '$$$';
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 vhs-effect">
          <h1 className="text-5xl md:text-7xl font-black cinzel neon-glow mb-4">
            YOUR JOURNEY
          </h1>
          <p className="text-xl md:text-2xl text-[#01CDFE] mb-8">
            Personalized recommendations just for you
          </p>

          {/* Preferences Summary */}
          <div className="retro-card p-6 max-w-4xl mx-auto mb-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
              <div className="flex flex-col items-center gap-2">
                <Clock className="w-6 h-6 text-[#FF71CE]" />
                <span className="text-gray-400">Duration</span>
                <span className="text-[#05FFA1] font-bold">{preferences.duration} days</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <DollarSign className="w-6 h-6 text-[#FF71CE]" />
                <span className="text-gray-400">Budget</span>
                <span className="text-[#05FFA1] font-bold">{getBudgetIcon(preferences.budget)}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Users className="w-6 h-6 text-[#FF71CE]" />
                <span className="text-gray-400">Group</span>
                <span className="text-[#05FFA1] font-bold capitalize">{preferences.travelGroup}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <MapPin className="w-6 h-6 text-[#FF71CE]" />
                <span className="text-gray-400">Style</span>
                <span className="text-[#05FFA1] font-bold capitalize">{preferences.tourStyle.replace('-', ' ')}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Star className="w-6 h-6 text-[#FF71CE]" />
                <span className="text-gray-400">Interests</span>
                <span className="text-[#05FFA1] font-bold">{preferences.interests.length}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onReset}
            className="px-6 py-3 border-2 border-[#B967FF] text-[#B967FF] font-bold hover:bg-[#B967FF] hover:text-black transition-all flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="w-4 h-4" />
            START OVER
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('destinations')}
            className={`px-8 py-4 font-bold text-lg transition-all flex items-center gap-2 ${
              activeTab === 'destinations'
                ? 'border-2 border-[#FF71CE] bg-[#FF71CE]/10 text-[#FF71CE] neon-border'
                : 'border-2 border-gray-700 text-gray-400 hover:border-[#01CDFE] hover:text-[#01CDFE]'
            }`}
          >
            <MapPin className="w-5 h-5" />
            DESTINATIONS
          </button>
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`px-8 py-4 font-bold text-lg transition-all flex items-center gap-2 ${
              activeTab === 'itinerary'
                ? 'border-2 border-[#FF71CE] bg-[#FF71CE]/10 text-[#FF71CE] neon-border'
                : 'border-2 border-gray-700 text-gray-400 hover:border-[#01CDFE] hover:text-[#01CDFE]'
            }`}
          >
            <Calendar className="w-5 h-5" />
            ITINERARY
          </button>
        </div>

        {/* Content */}
        {activeTab === 'destinations' ? (
          <>
            {/* Destinations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className="retro-card overflow-hidden group hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a1f] via-transparent to-transparent"></div>
                    
                    {/* Match Score */}
                    <div className="absolute top-4 right-4 bg-[#05FFA1] text-black px-3 py-1 font-bold text-sm flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current" />
                      {destination.matchScore}%
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="text-xs text-[#01CDFE] mb-2 tracking-wider uppercase">
                      {destination.category}
                    </div>
                    <h3 className="text-xl font-bold text-[#FF71CE] mb-3">
                      {destination.name}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                      {destination.description}
                    </p>
                    
                    <button className="w-full py-3 border-2 border-[#05FFA1] text-[#05FFA1] font-bold hover:bg-[#05FFA1] hover:text-black transition-all flex items-center justify-center gap-2 group">
                      EXPLORE MORE
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Tips */}
            <div className="mt-16 retro-card p-8">
              <h2 className="text-3xl font-bold vaporwave-text-gradient mb-6 text-center">
                Pro Tips for Your Singapore Adventure
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl mb-3">🚇</div>
                  <h3 className="text-lg font-bold text-[#05FFA1] mb-2">Transportation</h3>
                  <p className="text-sm text-gray-400">Get an EZ-Link card for seamless MRT and bus travel across the island</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">🌡️</div>
                  <h3 className="text-lg font-bold text-[#05FFA1] mb-2">Weather</h3>
                  <p className="text-sm text-gray-400">Tropical climate year-round. Carry an umbrella and stay hydrated!</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl mb-3">💳</div>
                  <h3 className="text-lg font-bold text-[#05FFA1] mb-2">Payment</h3>
                  <p className="text-sm text-gray-400">Cards accepted everywhere, but carry some cash for hawker centers</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <Itinerary preferences={preferences} />
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p className="tracking-[0.3em]">◆ CRAFTED WITH VAPORWAVE AESTHETICS ◆</p>
          <p className="mt-2">Your adventure awaits in the Lion City</p>
        </div>
      </div>
    </div>
  );
};

export default Results;
