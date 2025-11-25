import { create } from 'zustand';
import { Project, ProjectType, ProjectStatus } from '@/types/project';

interface ProjectStore {
  projects: Project[];
  selectedProject: Project | null;
  
  // Actions
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setSelectedProject: (project: Project | null) => void;
  
  // Getters
  getProjectById: (id: string) => Project | undefined;
  getProjectsByTester: (testerId: string) => Project[];
  getProjectsByOrganization: (organizationId: string) => Project[];
}

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Mobile Banking App",
    type: "MAPT",
    status: "in-progress",
    progress: 65,
    issues: 12,
    testers: 3,
    startDate: "2024-01-10",
    endDate: "2024-02-10",
    assignedTesterIds: ["tester-1", "tester-2"],
    organizationId: "org-1",
    organizationName: "Tech Corp",
    targetUrl: "https://mobile-banking.example.com",
  },
  {
    id: "2",
    name: "Payment Gateway API",
    type: "WSPT",
    status: "in-progress",
    progress: 45,
    issues: 8,
    testers: 2,
    startDate: "2024-01-20",
    endDate: "2024-02-20",
    assignedTesterIds: ["tester-1"],
    organizationId: "org-2",
    organizationName: "Finance Inc",
    targetUrl: "https://api.payment.example.com",
  },
  {
    id: "3",
    name: "Admin Dashboard",
    type: "WAPT",
    status: "completed",
    progress: 100,
    issues: 24,
    testers: 4,
    startDate: "2023-12-01",
    endDate: "2024-01-15",
    assignedTesterIds: ["tester-2", "tester-3"],
    organizationId: "org-1",
    organizationName: "Tech Corp",
  },
  {
    id: "4",
    name: "Network Scanning",
    type: "NTPT",
    status: "not-started",
    progress: 0,
    issues: 0,
    testers: 0,
    startDate: "2024-02-01",
    endDate: "2024-03-01",
    assignedTesterIds: [],
  },
  {
    id: "5",
    name: "Smart Contract Audit",
    type: "SCA",
    status: "in-progress",
    progress: 30,
    issues: 5,
    testers: 2,
    startDate: "2024-01-25",
    endDate: "2024-02-25",
    assignedTesterIds: ["tester-3"],
  },
];

export const useProjectStore = create<ProjectStore>((set, get) => ({
  projects: initialProjects,
  selectedProject: null,

  setProjects: (projects) => set({ projects }),

  addProject: (project) =>
    set((state) => ({
      projects: [...state.projects, project],
    })),

  updateProject: (id, updates) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === id ? { ...project, ...updates } : project
      ),
      selectedProject:
        state.selectedProject?.id === id
          ? { ...state.selectedProject, ...updates }
          : state.selectedProject,
    })),

  deleteProject: (id) =>
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== id),
      selectedProject:
        state.selectedProject?.id === id ? null : state.selectedProject,
    })),

  setSelectedProject: (project) => set({ selectedProject: project }),

  getProjectById: (id) => {
    const state = get();
    return state.projects.find((project) => project.id === id);
  },

  getProjectsByTester: (testerId) => {
    const state = get();
    return state.projects.filter((project) =>
      project.assignedTesterIds.includes(testerId)
    );
  },

  getProjectsByOrganization: (organizationId) => {
    const state = get();
    return state.projects.filter(
      (project) => project.organizationId === organizationId
    );
  },
}));

