import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ProfileCard } from '../components/ProfileCard';
import { ActionChip } from '../components/ActionChip';
import { mockUsers } from '../data/mockData';
import { MessageCircle, Calendar, Heart } from 'lucide-react';

export const MatchesPage: React.FC = () => {
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  // Simulate some matches (first 3 users)
  const matches = mockUsers.slice(0, 3);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message = {
      id: Date.now(),
      sender: 'me',
      content: newMessage,
      timestamp: new Date().toISOString()
    };
    
    setMessages([...messages, message]);
    setNewMessage('');
  };

  if (selectedMatch) {
    const matchedUser = matches.find(user => user.userId === selectedMatch);
    if (!matchedUser) return null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setSelectedMatch(null)}
              className="px-4 py-2 bg-white/90 backdrop-blur-lg rounded-lg shadow-card hover:shadow-lg transition-shadow"
            >
              ← Back
            </button>
            <div className="flex items-center gap-3">
              <img
                src={matchedUser.profilePicUrl}
                alt={matchedUser.displayName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <h2 className="text-2xl font-bold text-text-primary">
                {matchedUser.displayName}
              </h2>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-lg rounded-lg shadow-card overflow-hidden">
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-16">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 text-text-secondary" />
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Start a Conversation
                  </h3>
                  <p className="text-text-secondary">
                    Send a message to {matchedUser.displayName} to begin collaborating!
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`
                        max-w-xs lg:max-w-md px-4 py-2 rounded-lg
                        ${message.sender === 'me' 
                          ? 'bg-primary text-white' 
                          : 'bg-gray-100 text-text-primary'
                        }
                      `}
                    >
                      <p>{message.content}</p>
                      <p className="text-xs opacity-75 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-gray-100 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                />
                <ActionChip onClick={sendMessage}>
                  Send
                </ActionChip>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-screen-lg mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-text-primary mb-2">Your Matches</h2>
          <p className="text-text-secondary">
            Connect with collaborators who are interested in your projects
          </p>
        </div>

        {matches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {matches.map((user) => (
              <motion.div
                key={user.userId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                <ProfileCard user={user} variant="base" />
                
                <div className="absolute top-4 right-4">
                  <div className="bg-pink-100 text-pink-600 rounded-full p-2">
                    <Heart className="w-4 h-4 fill-current" />
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <ActionChip
                    onClick={() => setSelectedMatch(user.userId)}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </ActionChip>
                  
                  <ActionChip variant="secondary">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Call
                  </ActionChip>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white/90 backdrop-blur-lg rounded-lg p-8 shadow-card max-w-md mx-auto">
              <Heart className="w-16 h-16 mx-auto mb-4 text-text-secondary" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">No Matches Yet</h3>
              <p className="text-text-secondary mb-6">
                Start swiping on the Discover page to find potential collaborators for your projects.
              </p>
              <ActionChip>
                Start Discovering
              </ActionChip>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};