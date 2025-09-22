export interface User {
  userId: string;
  displayName: string;
  profilePicUrl: string;
  skills: string[];
  collaborationStyle: string[];
  projectsCreated: number;
  projectsJoined: number;
  bio?: string;
  location?: string;
}

export interface Project {
  projectId: string;
  projectName: string;
  description: string;
  goals: string[];
  requiredRoles: RequiredRole[];
  status: 'active' | 'completed' | 'paused';
  createdAt: string;
  updatedAt: string;
  ownerId: string;
  collaborators: User[];
  category: string;
}

export interface RequiredRole {
  roleId: string;
  roleName: string;
  skillsNeeded: string[];
  filled: boolean;
  assignedUserId?: string;
}

export interface SkillTag {
  skillId: string;
  skillName: string;
  category: string;
}

export interface ProjectVersion {
  versionId: string;
  projectId: string;
  versionNumber: string;
  changes: string;
  commitMessage: string;
  authorId: string;
  createdAt: string;
}

export interface Match {
  matchId: string;
  userId1: string;
  userId2: string;
  projectId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}