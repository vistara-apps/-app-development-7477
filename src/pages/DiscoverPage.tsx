import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProfileCard } from '../components/ProfileCard';
import { ActionChip } from '../components/ActionChip';
import { mockUsers } from '../data/mockData';
import { User } from '../types';
import { Sparkles, Filter } from 'lucide-react';

export const DiscoverPage: React.FC = () => {
  const [currentUserIndex, setCurrentUserIndex] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    skills: [] as string[],
    location: '',
    collaborationStyle: [] as string[]
  });

  const currentUser = mockUsers[currentUserIndex];

  const handleSwipeLeft = () => {
    if (currentUserIndex < mockUsers.length - 1) {
      setCurrentUserIndex(currentUserIndex + 1);
    }
  };

  const handleSwipeRight = () => {
    // Simulate match logic
    console.log(`Matched with ${currentUser.displayName}!`);
    if (currentUserIndex < mockUsers.length - 1) {
      setCurrentUserIndex(currentUserIndex + 1);
    }
  };

  if (currentUserIndex >= mockUsers.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-screen-lg mx-auto">
          <div className="text-center py-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white/90 backdrop-blur-lg rounded-lg p-8 shadow-card max-w-md mx-auto"
            >
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-accent" />
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                No More Collaborators
              </h2>
              <p className="text-text-secondary mb-6">
                You've seen all available collaborators. Check back later for more matches!
              </p>
              <ActionChip onClick={() => setCurrentUserIndex(0)}>
                Start Over
              </ActionChip>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-2">
              Discover Collaborators
            </h2>
            <p className="text-text-secondary">
              Find the perfect partner for your next project
            </p>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-lg rounded-lg shadow-card hover:shadow-lg transition-shadow"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card mb-8"
          >
            <h3 className="text-lg font-semibold text-text-primary mb-4">Filter Collaborators</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Skills
                </label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>All Skills</option>
                  <option>React</option>
                  <option>UI/UX Design</option>
                  <option>Smart Contracts</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Location
                </label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Any Location</option>
                  <option>Remote</option>
                  <option>San Francisco</option>
                  <option>New York</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Style
                </label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Any Style</option>
                  <option>Remote</option>
                  <option>Agile</option>
                  <option>Design Thinking</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentUserIndex}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ProfileCard
                  user={currentUser}
                  variant="swipable"
                  onSwipeLeft={handleSwipeLeft}
                  onSwipeRight={handleSwipeRight}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-text-secondary text-sm">
            {currentUserIndex + 1} of {mockUsers.length} collaborators
          </p>
        </div>
      </div>
    </div>
  );
};