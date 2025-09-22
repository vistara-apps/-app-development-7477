import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { RoleTag } from '../components/RoleTag';
import { ActionChip } from '../components/ActionChip';
import { WhiteboardArea } from '../components/WhiteboardArea';
import { mockProjects } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Plus, Zap, Users } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [premiumUnlocked, setPremiumUnlocked] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumUnlock = async () => {
    try {
      await createSession();
      setPremiumUnlocked(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const selectedProjectData = mockProjects.find(p => p.projectId === selectedProject);

  if (selectedProject && selectedProjectData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => setSelectedProject(null)}
              className="px-4 py-2 bg-white/90 backdrop-blur-lg rounded-lg shadow-card hover:shadow-lg transition-shadow"
            >
              ← Back
            </button>
            <h2 className="text-3xl font-bold text-text-primary">
              {selectedProjectData.projectName}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card mb-6">
                <h3 className="text-xl font-semibold text-text-primary mb-4">Project Overview</h3>
                <p className="text-text-secondary mb-6">{selectedProjectData.description}</p>

                <div className="mb-6">
                  <h4 className="text-lg font-medium text-text-primary mb-3">Goals</h4>
                  <ul className="space-y-2">
                    {selectedProjectData.goals.map((goal, index) => (
                      <li key={index} className="flex items-center text-text-secondary">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-medium text-text-primary mb-3">Required Roles</h4>
                  <div className="space-y-3">
                    {selectedProjectData.requiredRoles.map((role) => (
                      <div key={role.roleId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <RoleTag role={role} />
                        <div className="text-sm text-text-secondary">
                          Skills: {role.skillsNeeded.join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {!premiumUnlocked ? (
                  <div className="bg-gradient-to-r from-accent/10 to-primary/10 p-6 rounded-lg text-center">
                    <Zap className="w-8 h-8 mx-auto mb-3 text-accent" />
                    <h4 className="text-lg font-semibold text-text-primary mb-2">
                      Unlock Collaborative Whiteboard
                    </h4>
                    <p className="text-text-secondary mb-4">
                      Access advanced project collaboration tools including real-time whiteboarding and version control.
                    </p>
                    <ActionChip onClick={handlePremiumUnlock}>
                      Unlock for $0.001 ETH
                    </ActionChip>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-medium text-text-primary">Collaborative Whiteboard</h4>
                      <ActionChip
                        variant="secondary"
                        onClick={() => setShowWhiteboard(!showWhiteboard)}
                      >
                        {showWhiteboard ? 'Hide' : 'Show'} Whiteboard
                      </ActionChip>
                    </div>
                    {showWhiteboard && (
                      <WhiteboardArea
                        variant="empty"
                        onSave={(data) => console.log('Whiteboard saved:', data)}
                      />
                    )}
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Project Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Status</span>
                    <span className="text-accent font-medium capitalize">{selectedProjectData.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Created</span>
                    <span className="text-text-primary">{new Date(selectedProjectData.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Collaborators</span>
                    <span className="text-text-primary">{selectedProjectData.collaborators.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Open Roles</span>
                    <span className="text-text-primary">{selectedProjectData.requiredRoles.filter(r => !r.filled).length}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <ActionChip>Find Collaborators</ActionChip>
                </div>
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-2">My Projects</h2>
            <p className="text-text-secondary">Manage and collaborate on your projects</p>
          </div>
          
          <ActionChip onClick={() => setShowCreateForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </ActionChip>
        </div>

        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-lg rounded-lg p-6 shadow-card mb-8"
          >
            <h3 className="text-xl font-semibold text-text-primary mb-4">Create New Project</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Project Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Description
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                  placeholder="Describe your project"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Category
                </label>
                <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Select category</option>
                  <option>DeFi</option>
                  <option>Creator Economy</option>
                  <option>NFT</option>
                  <option>Gaming</option>
                </select>
              </div>
              <div className="flex gap-4">
                <ActionChip onClick={() => setShowCreateForm(false)}>
                  Create Project
                </ActionChip>
                <ActionChip
                  variant="secondary"
                  onClick={() => setShowCreateForm(false)}
                >
                  Cancel
                </ActionChip>
              </div>
            </form>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockProjects.map((project) => (
            <ProjectCard
              key={project.projectId}
              project={project}
              variant="details"
              onClick={() => setSelectedProject(project.projectId)}
            />
          ))}
        </div>

        {mockProjects.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white/90 backdrop-blur-lg rounded-lg p-8 shadow-card max-w-md mx-auto">
              <Users className="w-16 h-16 mx-auto mb-4 text-text-secondary" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">No Projects Yet</h3>
              <p className="text-text-secondary mb-6">
                Create your first project to start collaborating with other creators.
              </p>
              <ActionChip onClick={() => setShowCreateForm(true)}>
                Create Project
              </ActionChip>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};