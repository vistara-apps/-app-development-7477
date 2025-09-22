import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Target, ChevronRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  variant?: 'base' | 'details';
  onClick?: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  variant = 'base',
  onClick
}) => {
  const openRoles = project.requiredRoles.filter(role => !role.filled);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card card-hover cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            {project.projectName}
          </h3>
          <span className="px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium">
            {project.category}
          </span>
        </div>
        <ChevronRight className="w-5 h-5 text-text-secondary" />
      </div>

      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {project.description}
      </p>

      {variant === 'details' && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-text-primary mb-2">Goals:</h4>
          <ul className="text-xs text-text-secondary space-y-1">
            {project.goals.slice(0, 2).map((goal, index) => (
              <li key={index} className="flex items-center">
                <Target className="w-3 h-3 mr-2 text-accent" />
                {goal}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center text-text-secondary">
          <Calendar className="w-4 h-4 mr-1" />
          <span>{new Date(project.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center text-accent">
          <Users className="w-4 h-4 mr-1" />
          <span>{openRoles.length} roles open</span>
        </div>
      </div>

      {openRoles.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            {openRoles.slice(0, 2).map((role) => (
              <span
                key={role.roleId}
                className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
              >
                {role.roleName}
              </span>
            ))}
            {openRoles.length > 2 && (
              <span className="px-2 py-1 bg-gray-100 text-text-secondary rounded text-xs">
                +{openRoles.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};