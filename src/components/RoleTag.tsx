import React from 'react';
import { Check, User } from 'lucide-react';
import { RequiredRole } from '../types';

interface RoleTagProps {
  role: RequiredRole;
  variant?: 'required' | 'filled';
}

export const RoleTag: React.FC<RoleTagProps> = ({ role, variant = 'required' }) => {
  const isFilled = role.filled;

  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
        ${isFilled 
          ? 'bg-green-100 text-green-700' 
          : 'bg-orange-100 text-orange-700'
        }
      `}
    >
      {isFilled ? (
        <Check className="w-4 h-4" />
      ) : (
        <User className="w-4 h-4" />
      )}
      <span>{role.roleName}</span>
      {!isFilled && (
        <span className="text-xs opacity-75">
          ({role.skillsNeeded.length} skills needed)
        </span>
      )}
    </div>
  );
};