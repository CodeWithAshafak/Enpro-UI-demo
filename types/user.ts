export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
  organization: string;
  organizationId?: string;
  status: "active" | "inactive";
  lastLogin: string;
}

export type UserRole = "superadmin" | "admin" | "tester" | "developer" | "client";

