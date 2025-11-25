export type IssueSeverity = "critical" | "high" | "medium" | "low";
export type IssueStatus = "open" | "assigned" | "in-progress" | "fixed" | "retest" | "verified" | "reopened" | "closed";
export type IssueCategory = "WAPT" | "MAPT" | "WSPT" | "NTPT" | "SCR" | "SCA";

export interface Issue {
  id: string;
  title: string;
  severity: IssueSeverity;
  status: IssueStatus;
  category: IssueCategory;
  project: string;
  projectId?: string;
  organization?: string;
  organizationId?: string;
  reporter: string;
  reporterId?: string;
  assignee: string;
  assigneeId?: string;
  createdAt: string;
  dueDate: string;
  slaBreach: boolean;
  description?: string;
  poc?: string;
  remediation?: string;
  comments?: string[];
}

