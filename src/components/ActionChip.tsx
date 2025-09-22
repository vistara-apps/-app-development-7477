import React from 'react';
import { motion } from 'framer-motion';

interface ActionChipProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'destructive';
  onClick?: () => void;
  disabled?: boolean;
}

export const ActionChip: React.FC<ActionChipProps> = ({
  children,
  variant = 'primary',
  onClick,
  disabled = false
}) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200',
    destructive: 'bg-red-100 text-red-600 hover:bg-red-200'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`
        px-4 py-2 rounded-lg font-medium text-sm transition-colors
        ${variants[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};