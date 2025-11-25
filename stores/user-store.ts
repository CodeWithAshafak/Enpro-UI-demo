import { create } from 'zustand';
import { User } from '@/types/user';

interface UserStore {
  users: User[];
  selectedUser: User | null;
  
  // Actions
  setUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  setSelectedUser: (user: User | null) => void;
  
  // Getters
  getUserById: (id: string) => User | undefined;
  getUsersByRole: (role: string) => User[];
  getUsersByOrganization: (organizationId: string) => User[];
  getTesters: () => User[];
  getAdmins: () => User[];
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "John Admin",
    email: "john@techcorp.com",
    roles: ["admin"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "2 hours ago",
  },
  {
    id: "2",
    name: "Alice Tester",
    email: "alice@techcorp.com",
    roles: ["tester"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "1 day ago",
  },
  {
    id: "3",
    name: "Bob Developer",
    email: "bob@financeinc.com",
    roles: ["developer"],
    organization: "Finance Inc",
    organizationId: "org-2",
    status: "active",
    lastLogin: "3 days ago",
  },
  {
    id: "4",
    name: "Carol Client",
    email: "carol@healthplus.com",
    roles: ["client"],
    organization: "Healthcare Plus",
    organizationId: "org-3",
    status: "active",
    lastLogin: "5 days ago",
  },
  {
    id: "5",
    name: "David Inactive",
    email: "david@retail.com",
    roles: ["tester"],
    organization: "Retail Solutions",
    organizationId: "org-4",
    status: "inactive",
    lastLogin: "2 months ago",
  },
  {
    id: "tester-1",
    name: "Alice Tester",
    email: "alice@techcorp.com",
    roles: ["tester"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "1 day ago",
  },
  {
    id: "tester-2",
    name: "Bob Tester",
    email: "bob.tester@techcorp.com",
    roles: ["tester"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "3 hours ago",
  },
  {
    id: "tester-3",
    name: "Charlie Tester",
    email: "charlie@financeinc.com",
    roles: ["tester"],
    organization: "Finance Inc",
    organizationId: "org-2",
    status: "active",
    lastLogin: "5 hours ago",
  },
  {
    id: "admin-1",
    name: "Mike Admin",
    email: "mike@techcorp.com",
    roles: ["admin"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "1 hour ago",
  },
  {
    id: "admin-2",
    name: "Sarah Admin",
    email: "sarah@techcorp.com",
    roles: ["admin"],
    organization: "Tech Corp",
    organizationId: "org-1",
    status: "active",
    lastLogin: "30 minutes ago",
  },
];

export const useUserStore = create<UserStore>((set, get) => ({
  users: initialUsers,
  selectedUser: null,

  setUsers: (users) => set({ users }),

  addUser: (user) =>
    set((state) => ({
      users: [...state.users, user],
    })),

  updateUser: (id, updates) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...updates } : user
      ),
      selectedUser:
        state.selectedUser?.id === id
          ? { ...state.selectedUser, ...updates }
          : state.selectedUser,
    })),

  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
      selectedUser:
        state.selectedUser?.id === id ? null : state.selectedUser,
    })),

  setSelectedUser: (user) => set({ selectedUser: user }),

  getUserById: (id) => {
    const state = get();
    return state.users.find((user) => user.id === id);
  },

  getUsersByRole: (role) => {
    const state = get();
    return state.users.filter((user) => user.roles.includes(role));
  },

  getUsersByOrganization: (organizationId) => {
    const state = get();
    return state.users.filter((user) => user.organizationId === organizationId);
  },

  getTesters: () => {
    const state = get();
    return state.users.filter((user) => user.roles.includes("tester"));
  },

  getAdmins: () => {
    const state = get();
    return state.users.filter((user) => user.roles.includes("admin"));
  },
}));

