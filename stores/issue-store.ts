import { create } from 'zustand';
import { Issue, IssueStatus } from '@/types/issue';

interface IssueStore {
  issues: Issue[];
  selectedIssue: Issue | null;
  
  // Actions
  setIssues: (issues: Issue[]) => void;
  addIssue: (issue: Issue) => void;
  updateIssue: (id: string, updates: Partial<Issue>) => void;
  deleteIssue: (id: string) => void;
  setSelectedIssue: (issue: Issue | null) => void;
  updateIssueStatus: (id: string, status: IssueStatus) => void;
  addComment: (issueId: string, comment: string) => void;
  
  // Getters
  getIssueById: (id: string) => Issue | undefined;
  getIssuesByProject: (projectId: string) => Issue[];
  getIssuesByOrganization: (organizationId: string) => Issue[];
  getIssuesBySeverity: (severity: Issue['severity']) => Issue[];
  getIssuesByStatus: (status: IssueStatus) => Issue[];
  getIssuesByAssignee: (assigneeId: string) => Issue[];
}

const initialIssues: Issue[] = [
  {
    id: "1",
    title: "SQL Injection in Login Form",
    severity: "critical",
    status: "in-progress",
    category: "WAPT",
    project: "Mobile Banking",
    projectId: "1",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-10",
    dueDate: "2024-01-17",
    slaBreach: false,
  },
  {
    id: "2",
    title: "CSRF Token Missing",
    severity: "high",
    status: "open",
    category: "WAPT",
    project: "Mobile Banking",
    projectId: "1",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Unassigned",
    createdAt: "2024-01-11",
    dueDate: "2024-01-18",
    slaBreach: false,
  },
  {
    id: "3",
    title: "Weak Encryption Algorithm",
    severity: "high",
    status: "fixed",
    category: "MAPT",
    project: "Payment Gateway",
    projectId: "2",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-12",
    dueDate: "2024-01-19",
    slaBreach: false,
  },
  {
    id: "4",
    title: "XXE Vulnerability",
    severity: "medium",
    status: "verified",
    category: "WSPT",
    project: "API Gateway",
    projectId: "4",
    organization: "Tech Corp",
    organizationId: "org-1",
    reporter: "You",
    reporterId: "tester-2",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-08",
    dueDate: "2024-01-15",
    slaBreach: false,
  },
  {
    id: "5",
    title: "Insecure Direct Object Reference",
    severity: "high",
    status: "retest",
    category: "WAPT",
    project: "Admin Dashboard",
    projectId: "3",
    organization: "Tech Corp",
    organizationId: "org-1",
    reporter: "You",
    reporterId: "tester-2",
    assignee: "Unassigned",
    createdAt: "2024-01-09",
    dueDate: "2024-01-16",
    slaBreach: true,
  },
  {
    id: "6",
    title: "SQL Injection in Login",
    severity: "critical",
    status: "open",
    category: "WAPT",
    project: "API Gateway",
    projectId: "4",
    organization: "Tech Corp",
    organizationId: "org-1",
    reporter: "You",
    reporterId: "tester-2",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-10",
    dueDate: "2024-06-20",
    slaBreach: false,
  },
  {
    id: "7",
    title: "XSS Vulnerability",
    severity: "high",
    status: "in-progress",
    category: "WAPT",
    project: "Mobile Banking App",
    projectId: "1",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-11",
    dueDate: "2024-06-22",
    slaBreach: false,
  },
  {
    id: "8",
    title: "Weak Password Policy",
    severity: "medium",
    status: "fixed",
    category: "WAPT",
    project: "Payment Gateway",
    projectId: "2",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-12",
    dueDate: "2024-06-18",
    slaBreach: false,
  },
  {
    id: "9",
    title: "API Rate Limiting Missing",
    severity: "high",
    status: "open",
    category: "WSPT",
    project: "Payment Gateway",
    projectId: "2",
    organization: "Finance Inc",
    organizationId: "org-2",
    reporter: "You",
    reporterId: "tester-1",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-13",
    dueDate: "2024-06-25",
    slaBreach: false,
  },
  {
    id: "10",
    title: "Insecure Data Storage",
    severity: "critical",
    status: "retest",
    category: "MAPT",
    project: "Patient Portal",
    organization: "Healthcare Plus",
    organizationId: "org-3",
    reporter: "You",
    reporterId: "tester-3",
    assignee: "Dev Team",
    assigneeId: "3",
    createdAt: "2024-01-14",
    dueDate: "2024-06-19",
    slaBreach: false,
  },
];

export const useIssueStore = create<IssueStore>((set, get) => ({
  issues: initialIssues,
  selectedIssue: null,

  setIssues: (issues) => set({ issues }),

  addIssue: (issue) =>
    set((state) => ({
      issues: [...state.issues, issue],
    })),

  updateIssue: (id, updates) =>
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === id ? { ...issue, ...updates } : issue
      ),
      selectedIssue:
        state.selectedIssue?.id === id
          ? { ...state.selectedIssue, ...updates }
          : state.selectedIssue,
    })),

  deleteIssue: (id) =>
    set((state) => ({
      issues: state.issues.filter((issue) => issue.id !== id),
      selectedIssue:
        state.selectedIssue?.id === id ? null : state.selectedIssue,
    })),

  setSelectedIssue: (issue) => set({ selectedIssue: issue }),

  updateIssueStatus: (id, status) =>
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === id ? { ...issue, status } : issue
      ),
      selectedIssue:
        state.selectedIssue?.id === id
          ? { ...state.selectedIssue, status }
          : state.selectedIssue,
    })),

  addComment: (issueId, comment) =>
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              comments: [...(issue.comments || []), comment],
            }
          : issue
      ),
      selectedIssue:
        state.selectedIssue?.id === issueId
          ? {
              ...state.selectedIssue,
              comments: [...(state.selectedIssue.comments || []), comment],
            }
          : state.selectedIssue,
    })),

  getIssueById: (id) => {
    const state = get();
    return state.issues.find((issue) => issue.id === id);
  },

  getIssuesByProject: (projectId) => {
    const state = get();
    return state.issues.filter((issue) => issue.projectId === projectId);
  },

  getIssuesByOrganization: (organizationId) => {
    const state = get();
    return state.issues.filter((issue) => issue.organizationId === organizationId);
  },

  getIssuesBySeverity: (severity) => {
    const state = get();
    return state.issues.filter((issue) => issue.severity === severity);
  },

  getIssuesByStatus: (status) => {
    const state = get();
    return state.issues.filter((issue) => issue.status === status);
  },

  getIssuesByAssignee: (assigneeId) => {
    const state = get();
    return state.issues.filter((issue) => issue.assigneeId === assigneeId);
  },
}));

