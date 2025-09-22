import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Users, Heart, X } from 'lucide-react';
import { User } from '../types';

interface ProfileCardProps {
  user: User;
  variant?: 'base' | 'swipable';
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  user,
  variant = 'base',
  onSwipeLeft,
  onSwipeRight
}) => {
  const cardVariants = {
    initial: { scale: 0.9, opacity: 0, y: 50 },
    animate: { scale: 1, opacity: 1, y: 0 },
    exit: { scale: 0.9, opacity: 0, x: 300 }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`
        bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card
        ${variant === 'swipable' ? 'max-w-sm mx-auto' : 'w-full'}
        card-hover
      `}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img
            src={user.profilePicUrl}
            alt={user.displayName}
            className="w-24 h-24 rounded-full object-cover border-4 border-accent"
          />
          <div className="absolute -bottom-2 -right-2 bg-accent text-white rounded-full p-2">
            <Users className="w-4 h-4" />
          </div>
        </div>

        <h3 className="text-xl font-semibold text-text-primary mb-2">
          {user.displayName}
        </h3>

        {user.location && (
          <div className="flex items-center text-text-secondary mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{user.location}</span>
          </div>
        )}

        {user.bio && (
          <p className="text-text-secondary text-sm mb-4 line-clamp-2">
            {user.bio}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {user.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
            >
              {skill}
            </span>
          ))}
          {user.skills.length > 3 && (
            <span className="px-3 py-1 bg-gray-100 text-text-secondary rounded-full text-xs">
              +{user.skills.length - 3} more
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-text-secondary mb-6">
          <div className="flex items-center">
            <Briefcase className="w-4 h-4 mr-1" />
            <span>{user.projectsCreated} created</span>
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>{user.projectsJoined} joined</span>
          </div>
        </div>

        {variant === 'swipable' && (
          <div className="flex gap-4">
            <button
              onClick={onSwipeLeft}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-100 text-red-600 rounded-lg font-medium hover:bg-red-200 transition-colors"
            >
              <X className="w-5 h-5" />
              Pass
            </button>
            <button
              onClick={onSwipeRight}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors"
            >
              <Heart className="w-5 h-5" />
              Match
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};