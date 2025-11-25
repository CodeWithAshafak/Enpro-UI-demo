import { create } from 'zustand';
import { Organization } from '@/types/organization';

interface OrganizationStore {
  organizations: Organization[];
  selectedOrganization: Organization | null;
  
  // Actions
  setOrganizations: (organizations: Organization[]) => void;
  addOrganization: (organization: Organization) => void;
  updateOrganization: (id: string, updates: Partial<Organization>) => void;
  deleteOrganization: (id: string) => void;
  setSelectedOrganization: (organization: Organization | null) => void;
  
  // Getters
  getOrganizationById: (id: string) => Organization | undefined;
  getOrganizationBySlug: (slug: string) => Organization | undefined;
}

const initialOrganizations: Organization[] = [
  {
    id: "1",
    name: "Tech Corp",
    slug: "techcorp",
    projects: 12,
    users: 24,
    status: "active",
    createdAt: "2024-01-15",
    industry: "Technology",
    contact: {
      email: "contact@techcorp.com",
      phone: "+1 (555) 123-4567",
      website: "https://techcorp.com",
    },
    description: "Leading technology solutions provider specializing in enterprise software and cloud services.",
    address: "123 Tech Street, San Francisco, CA 94105",
  },
  {
    id: "2",
    name: "Finance Inc",
    slug: "financeinc",
    projects: 8,
    users: 18,
    status: "active",
    createdAt: "2024-02-20",
    industry: "Financial Services",
    contact: {
      email: "info@financeinc.com",
      phone: "+1 (555) 234-5678",
      website: "https://financeinc.com",
    },
    description: "Financial services company providing banking and investment solutions.",
    address: "456 Finance Avenue, New York, NY 10001",
  },
  {
    id: "3",
    name: "Healthcare Plus",
    slug: "healthplus",
    projects: 5,
    users: 12,
    status: "active",
    createdAt: "2024-03-10",
    industry: "Healthcare",
    contact: {
      email: "support@healthplus.com",
      phone: "+1 (555) 345-6789",
      website: "https://healthplus.com",
    },
    description: "Healthcare technology company focused on patient management systems.",
    address: "789 Health Boulevard, Boston, MA 02115",
  },
  {
    id: "4",
    name: "Retail Solutions",
    slug: "retail",
    projects: 3,
    users: 8,
    status: "inactive",
    createdAt: "2024-01-05",
    industry: "Retail",
    contact: {
      email: "hello@retailsolutions.com",
      phone: "+1 (555) 456-7890",
      website: "https://retailsolutions.com",
    },
    description: "Retail management solutions for modern e-commerce platforms.",
    address: "321 Retail Drive, Chicago, IL 60601",
  },
];

export const useOrganizationStore = create<OrganizationStore>((set, get) => ({
  organizations: initialOrganizations,
  selectedOrganization: null,

  setOrganizations: (organizations) => set({ organizations }),

  addOrganization: (organization) =>
    set((state) => ({
      organizations: [...state.organizations, organization],
    })),

  updateOrganization: (id, updates) =>
    set((state) => ({
      organizations: state.organizations.map((org) =>
        org.id === id ? { ...org, ...updates } : org
      ),
      selectedOrganization:
        state.selectedOrganization?.id === id
          ? { ...state.selectedOrganization, ...updates }
          : state.selectedOrganization,
    })),

  deleteOrganization: (id) =>
    set((state) => ({
      organizations: state.organizations.filter((org) => org.id !== id),
      selectedOrganization:
        state.selectedOrganization?.id === id ? null : state.selectedOrganization,
    })),

  setSelectedOrganization: (organization) => set({ selectedOrganization: organization }),

  getOrganizationById: (id) => {
    const state = get();
    return state.organizations.find((org) => org.id === id);
  },

  getOrganizationBySlug: (slug) => {
    const state = get();
    return state.organizations.find((org) => org.slug === slug);
  },
}));

