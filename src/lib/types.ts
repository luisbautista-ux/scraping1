import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'HR' | 'Cybersecurity' | 'Employee';
  department: 'Marketing' | 'Sales' | 'IT' | 'Finance' | 'HR';
  onboardingDate: string;
  avatar: string;
  score: number;
};

export type Campaign = {
  id: string;
  name: string;
  status: 'Draft' | 'Active' | 'Completed';
  templateId: string;
  targetAudience: string[];
  startDate: string;
  endDate: string;
  clickRate: number;
  reportRate: number;
};

export type EmailTemplate = {
  id: string;
  name: string;
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
};

export type CampaignResult = {
  userId: string;
  userName: string;
  userAvatar: string;
  department: string;
  action: 'Clicked' | 'Reported' | 'Ignored' | 'Pending';
  timestamp?: string;
};

export type Badge = {
  id: string;
  name: string;
  iconUrl: string;
  description: string;
};

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
};
