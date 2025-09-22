import { User, Project, SkillTag } from '../types';

export const skillTags: SkillTag[] = [
  { skillId: '1', skillName: 'React', category: 'Frontend' },
  { skillId: '2', skillName: 'Node.js', category: 'Backend' },
  { skillId: '3', skillName: 'UI/UX Design', category: 'Design' },
  { skillId: '4', skillName: 'Product Management', category: 'Business' },
  { skillId: '5', skillName: 'Marketing', category: 'Business' },
  { skillId: '6', skillName: 'Smart Contracts', category: 'Blockchain' },
  { skillId: '7', skillName: 'Data Science', category: 'Analytics' },
  { skillId: '8', skillName: 'Mobile Development', category: 'Mobile' },
];

export const mockUsers: User[] = [
  {
    userId: '1',
    displayName: 'Alex Chen',
    profilePicUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    skills: ['React', 'Node.js', 'Smart Contracts'],
    collaborationStyle: ['Remote', 'Agile', 'Open Source'],
    projectsCreated: 5,
    projectsJoined: 12,
    bio: 'Full-stack developer passionate about Web3 and DeFi applications.',
    location: 'San Francisco, CA'
  },
  {
    userId: '2',
    displayName: 'Maya Patel',
    profilePicUrl: 'https://images.unsplash.com/photo-1494790108755-2616b9162914?w=150&h=150&fit=crop&crop=face',
    skills: ['UI/UX Design', 'Product Management', 'Marketing'],
    collaborationStyle: ['Remote', 'Design Thinking', 'User-Centered'],
    projectsCreated: 8,
    projectsJoined: 15,
    bio: 'Product designer with 5+ years experience in startups and Web3.',
    location: 'New York, NY'
  },
  {
    userId: '3',
    displayName: 'Jordan Kim',
    profilePicUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    skills: ['Data Science', 'Mobile Development', 'Marketing'],
    collaborationStyle: ['Hybrid', 'Data-Driven', 'Growth Hacking'],
    projectsCreated: 3,
    projectsJoined: 7,
    bio: 'Growth engineer specializing in data-driven product development.',
    location: 'Austin, TX'
  },
  {
    userId: '4',
    displayName: 'Sam Rivera',
    profilePicUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    skills: ['Smart Contracts', 'Node.js', 'Product Management'],
    collaborationStyle: ['Remote', 'Blockchain', 'DeFi'],
    projectsCreated: 4,
    projectsJoined: 9,
    bio: 'Blockchain developer building the future of decentralized finance.',
    location: 'Remote'
  },
  {
    userId: '5',
    displayName: 'Emma Thompson',
    profilePicUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    skills: ['UI/UX Design', 'React', 'Marketing'],
    collaborationStyle: ['Creative', 'User-Centered', 'Iterative'],
    projectsCreated: 6,
    projectsJoined: 11,
    bio: 'Creative technologist bridging design and development.',
    location: 'London, UK'
  }
];

export const mockProjects: Project[] = [
  {
    projectId: '1',
    projectName: 'DeFi Dashboard',
    description: 'A comprehensive dashboard for tracking DeFi investments and yields across multiple protocols.',
    goals: ['User-friendly interface', 'Real-time data', 'Multi-chain support'],
    requiredRoles: [
      {
        roleId: '1',
        roleName: 'Frontend Developer',
        skillsNeeded: ['React', 'UI/UX Design'],
        filled: false
      },
      {
        roleId: '2',
        roleName: 'Smart Contract Developer',
        skillsNeeded: ['Smart Contracts', 'Node.js'],
        filled: false
      }
    ],
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    ownerId: '1',
    collaborators: [],
    category: 'DeFi'
  },
  {
    projectId: '2',
    projectName: 'Creator Economy Platform',
    description: 'A platform connecting creators with brands for authentic collaborations and NFT launches.',
    goals: ['Creator monetization', 'Brand partnerships', 'NFT integration'],
    requiredRoles: [
      {
        roleId: '3',
        roleName: 'Product Manager',
        skillsNeeded: ['Product Management', 'Marketing'],
        filled: false
      },
      {
        roleId: '4',
        roleName: 'Mobile Developer',
        skillsNeeded: ['Mobile Development', 'React'],
        filled: false
      }
    ],
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18',
    ownerId: '2',
    collaborators: [],
    category: 'Creator Economy'
  }
];