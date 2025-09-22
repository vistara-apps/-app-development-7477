import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ActionChip } from '../components/ActionChip';
import { RoleTag } from '../components/RoleTag';
import { skillTags } from '../data/mockData';
import { Edit, MapPin, Briefcase, Users, Star } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    displayName: 'Your Name',
    bio: 'Creative technologist passionate about building the future.',
    location: 'San Francisco, CA',
    skills: ['React', 'UI/UX Design', 'Product Management'],
    collaborationStyle: ['Remote', 'Agile', 'User-Centered'],
    profilePicUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would save to backend
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-screen-lg mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-text-primary">My Profile</h2>
          <ActionChip
            onClick={() => setIsEditing(!isEditing)}
            variant={isEditing ? 'secondary' : 'primary'}
          >
            <Edit className="w-4 h-4 mr-2" />
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </ActionChip>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card mb-6">
              <div className="flex items-start gap-6 mb-6">
                <div className="relative">
                  <img
                    src={profile.profilePicUrl}
                    alt={profile.displayName}
                    className="w-24 h-24 rounded-full object-cover border-4 border-accent"
                  />
                  {isEditing && (
                    <button className="absolute -bottom-2 -right-2 bg-primary text-white rounded-full p-2">
                      <Edit className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={profile.displayName}
                        onChange={(e) => setProfile({...profile, displayName: e.target.value})}
                        className="w-full text-2xl font-bold bg-transparent border-b-2 border-primary focus:outline-none"
                      />
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        rows={3}
                      />
                      <input
                        type="text"
                        value={profile.location}
                        onChange={(e) => setProfile({...profile, location: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Location"
                      />
                    </div>
                  ) : (
                    <div>
                      <h1 className="text-2xl font-bold text-text-primary mb-2">
                        {profile.displayName}
                      </h1>
                      <p className="text-text-secondary mb-3">{profile.bio}</p>
                      <div className="flex items-center text-text-secondary">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{profile.location}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Skills</h3>
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {skillTags.map((skill) => (
                        <button
                          key={skill.skillId}
                          onClick={() => {
                            const newSkills = profile.skills.includes(skill.skillName)
                              ? profile.skills.filter(s => s !== skill.skillName)
                              : [...profile.skills, skill.skillName];
                            setProfile({...profile, skills: newSkills});
                          }}
                          className={`
                            px-3 py-1 rounded-full text-sm font-medium transition-colors
                            ${profile.skills.includes(skill.skillName)
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                            }
                          `}
                        >
                          {skill.skillName}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-text-primary mb-3">Collaboration Style</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.collaborationStyle.map((style) => (
                    <span
                      key={style}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-4">
                  <ActionChip onClick={handleSave}>
                    Save Changes
                  </ActionChip>
                  <ActionChip
                    variant="secondary"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </ActionChip>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-accent" />
                    <span className="text-text-secondary">Projects Created</span>
                  </div>
                  <span className="text-text-primary font-semibold">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span className="text-text-secondary">Collaborations</span>
                  </div>
                  <span className="text-text-primary font-semibold">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-accent" />
                    <span className="text-text-secondary">Rating</span>
                  </div>
                  <span className="text-text-primary font-semibold">4.8</span>
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="text-text-primary font-medium">Joined DeFi Dashboard</p>
                  <p className="text-text-secondary">2 days ago</p>
                </div>
                <div className="text-sm">
                  <p className="text-text-primary font-medium">Created Creator Platform</p>
                  <p className="text-text-secondary">1 week ago</p>
                </div>
                <div className="text-sm">
                  <p className="text-text-primary font-medium">Matched with Maya Patel</p>
                  <p className="text-text-secondary">2 weeks ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};