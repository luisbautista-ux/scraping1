import type { User, Campaign, EmailTemplate, CampaignResult, Badge } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  { id: 'usr_1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Empleado', department: 'Marketing', onboardingDate: '2023-10-15', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d', score: 280 },
  { id: 'usr_2', name: 'Bob Williams', email: 'bob@example.com', role: 'Empleado', department: 'Ventas', onboardingDate: '2023-11-01', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', score: 350 },
  { id: 'usr_3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Empleado', department: 'TI', onboardingDate: '2023-09-20', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d', score: 150 },
  { id: 'usr_4', name: 'Diana Miller', email: 'diana@example.com', role: 'RRHH', department: 'RRHH', onboardingDate: '2023-05-10', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', score: 450 },
  { id: 'usr_5', name: 'Ethan Davis', email: 'ethan@example.com', role: 'Administrador', department: 'TI', onboardingDate: '2023-01-01', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d', score: 500 },
];

export const campaigns: Campaign[] = [
  { id: 'camp_1', name: 'Prueba de Seguridad Onboarding Q4', status: 'Completada', templateId: 'tpl_1', targetAudience: ['Marketing', 'Ventas'], startDate: '2023-12-01', endDate: '2023-12-07', clickRate: 15, reportRate: 65 },
  { id: 'camp_2', name: 'Actualización de Política de TI', status: 'Activa', templateId: 'tpl_2', targetAudience: ['TI', 'Finanzas'], startDate: '2024-01-10', endDate: '2024-01-17', clickRate: 5, reportRate: 85 },
  { id: 'camp_3', name: 'Info Nuevos Beneficios Empleados', status: 'Activa', templateId: 'tpl_3', targetAudience: ['RRHH'], startDate: '2024-01-15', endDate: '2024-01-22', clickRate: 2, reportRate: 90 },
  { id: 'camp_4', name: 'Firma Urgente de Documento', status: 'Borrador', templateId: 'tpl_4', targetAudience: ['Ventas'], startDate: '2024-02-01', endDate: '2024-02-08', clickRate: 0, reportRate: 0 },
];

export const emailTemplates: EmailTemplate[] = [
  { id: 'tpl_1', name: 'Falso Restablecimiento de Contraseña', subject: 'Acción Requerida: Restablezca su Contraseña Corporativa', difficulty: 'Medio', description: 'Una clásica solicitud de restablecimiento de contraseña para probar la vigilancia.' },
  { id: 'tpl_2', name: 'Alerta de Seguridad de TI', subject: 'Alerta de Seguridad: Intento de Inicio de Sesión Inusual Detectado', difficulty: 'Difícil', description: 'Una convincente alerta de seguridad de un falso departamento de TI.' },
  { id: 'tpl_3', name: 'Comunicado de Beneficios de RRHH', subject: 'Importante: Cambios en sus Beneficios de Empleado', difficulty: 'Fácil', description: 'Un correo aparentemente inofensivo sobre los beneficios de la empresa.' },
  { id: 'tpl_4', name: 'Falsa Firma de Documento', subject: 'Solicitud de Firma: Revisión de Desempeño Q1', difficulty: 'Medio', description: 'Un correo que incita a los usuarios a hacer clic en un enlace para firmar un documento.' },
  { id: 'tpl_5', name: 'Spear Phishing Generado por IA', subject: 'Continuando nuestra conversación', difficulty: 'Difícil', description: 'Correo altamente personalizado sugerido por IA basado en el rol del empleado.' }
];

export const campaignResults: CampaignResult[] = [
  { userId: 'usr_1', userName: 'Alice Johnson', userAvatar: users[0].avatar, department: 'Marketing', action: 'Clic', timestamp: '2023-12-02T10:30:00Z' },
  { userId: 'usr_2', userName: 'Bob Williams', userAvatar: users[1].avatar, department: 'Ventas', action: 'Reportado', timestamp: '2023-12-02T11:00:00Z' },
  { userId: 'usr_3', userName: 'Charlie Brown', userAvatar: users[2].avatar, department: 'TI', action: 'Ignorado' },
];

export const recentActivities = [
    { user: users[1], action: 'reportó un intento de phishing en la campaña "Prueba de Seguridad Q4".' },
    { user: users[3], action: 'creó una nueva campaña "Auditoría Depto. Finanzas".' },
    { user: users[0], action: 'falló la simulación "Actualización de Política de TI".' },
    { user: users[2], action: 'obtuvo la insignia "Centinela Cibernético".' },
];

export const badges: Badge[] = [
  { id: 'badge_1', name: 'Cazador de Phishing', iconUrl: PlaceHolderImages.find(img => img.id === 'phish-finder-badge')?.imageUrl || '', description: 'Reportó su primer correo de phishing.' },
  { id: 'badge_2', name: 'Centinela Cibernético', iconUrl: PlaceHolderImages.find(img => img.id === 'cyber-sentinel-badge')?.imageUrl || '', description: 'Identificó con éxito 3 intentos de phishing consecutivos.' },
  { id: 'badge_3', name: 'Ojo de Águila', iconUrl: PlaceHolderImages.find(img => img.id === 'eagle-eye-badge')?.imageUrl || '', description: 'Reportó un intento de phishing de dificultad "Difícil".' },
];

export const reportData = {
  campaignName: 'Prueba de Seguridad Onboarding Q4',
  userAction: 'Clic',
  analysis: {
    whatHappened: "Hizo clic en un enlace sospechoso en un correo electrónico de phishing simulado. El correo estaba diseñado para parecer una solicitud legítima de restablecimiento de contraseña, pero contenía varias señales de alerta.",
    redFlags: [
      {
        signal: 'Dirección del Remitente no Coincide',
        details: 'El correo del remitente era "security@company-login.com" en lugar del oficial "it@company.com".',
        tip: 'Verifique siempre la dirección de correo electrónico del remitente, especialmente para solicitudes que involucren credenciales.'
      },
      {
        signal: 'Lenguaje Urgente y Amenazante',
        details: 'El asunto "Acción Requerida: Restablezca su Contraseña Corporativa" crea una falsa sensación de urgencia.',
        tip: 'Sea escéptico con los correos que lo presionan a actuar rápidamente. Los atacantes usan esta táctica para evitar una inspección cuidadosa.'
      },
      {
        signal: 'URL del Enlace Sospechosa',
        details: 'Pasar el cursor sobre el enlace habría revelado una URL que apuntaba a "http://reset-pw.xyz" en lugar del portal oficial de su empresa.',
        tip: 'Antes de hacer clic, siempre pase el cursor sobre los enlaces para previsualizar la URL de destino. Si parece desconocida, no haga clic.'
      }
    ],
    nextSteps: "Revise la política de seguridad de su empresa sobre cómo identificar el phishing. No se necesita ninguna otra acción para esta simulación. ¡Manténgase alerta!"
  }
};
