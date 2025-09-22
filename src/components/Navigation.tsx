import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart, Briefcase, Users, Settings } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'discover', icon: Heart, label: 'Discover' },
    { id: 'projects', icon: Briefcase, label: 'Projects' },
    { id: 'matches', icon: Users, label: 'Matches' },
    { id: 'profile', icon: Settings, label: 'Profile' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              CollabCraft
            </h1>
            
            <nav className="hidden md:flex gap-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors
                      ${activeTab === tab.id 
                        ? 'bg-primary text-white' 
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <ConnectButton />
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden border-t border-white/20">
          <div className="flex justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`
                    flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors
                    ${activeTab === tab.id 
                      ? 'text-primary' 
                      : 'text-text-secondary'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};