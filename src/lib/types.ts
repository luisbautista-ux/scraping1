import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Administrador' | 'RRHH' | 'Ciberseguridad' | 'Empleado';
  department: 'Marketing' | 'Ventas' | 'TI' | 'Finanzas' | 'RRHH';
  onboardingDate: string;
  avatar: string;
  score: number;
};

export type Campaign = {
  id: string;
  name: string;
  status: 'Borrador' | 'Activa' | 'Completada';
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
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  description: string;
};

export type CampaignResult = {
  userId: string;
  userName: string;
  userAvatar: string;
  department: string;
  action: 'Clic' | 'Reportado' | 'Ignorado' | 'Pendiente';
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
