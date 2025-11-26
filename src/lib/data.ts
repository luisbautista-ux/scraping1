import type { User, Campaign, EmailTemplate, CampaignResult, Badge } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const users: User[] = [
  { id: 'usr_1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Employee', department: 'Marketing', onboardingDate: '2023-10-15', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d', score: 280 },
  { id: 'usr_2', name: 'Bob Williams', email: 'bob@example.com', role: 'Employee', department: 'Sales', onboardingDate: '2023-11-01', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', score: 350 },
  { id: 'usr_3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Employee', department: 'IT', onboardingDate: '2023-09-20', avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d', score: 150 },
  { id: 'usr_4', name: 'Diana Miller', email: 'diana@example.com', role: 'HR', department: 'HR', onboardingDate: '2023-05-10', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d', score: 450 },
  { id: 'usr_5', name: 'Ethan Davis', email: 'ethan@example.com', role: 'Admin', department: 'IT', onboardingDate: '2023-01-01', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d', score: 500 },
];

export const campaigns: Campaign[] = [
  { id: 'camp_1', name: 'Q4 Onboarding Security Test', status: 'Completed', templateId: 'tpl_1', targetAudience: ['Marketing', 'Sales'], startDate: '2023-12-01', endDate: '2023-12-07', clickRate: 15, reportRate: 65 },
  { id: 'camp_2', name: 'IT Policy Update', status: 'Active', templateId: 'tpl_2', targetAudience: ['IT', 'Finance'], startDate: '2024-01-10', endDate: '2024-01-17', clickRate: 5, reportRate: 85 },
  { id: 'camp_3', name: 'New Employee Benefits Info', status: 'Active', templateId: 'tpl_3', targetAudience: ['HR'], startDate: '2024-01-15', endDate: '2024-01-22', clickRate: 2, reportRate: 90 },
  { id: 'camp_4', name: 'Urgent Document Signature', status: 'Draft', templateId: 'tpl_4', targetAudience: ['Sales'], startDate: '2024-02-01', endDate: '2024-02-08', clickRate: 0, reportRate: 0 },
];

export const emailTemplates: EmailTemplate[] = [
  { id: 'tpl_1', name: 'Fake Password Reset', subject: 'Action Required: Reset Your Corporate Password', difficulty: 'Medium', description: 'A classic password reset request to test vigilance.' },
  { id: 'tpl_2', name: 'IT Security Alert', subject: 'Security Alert: Unusual Login Attempt Detected', difficulty: 'Hard', description: 'A convincing security alert from a fake IT department.' },
  { id: 'tpl_3', name: 'HR Benefits Communication', subject: 'Important: Changes to Your Employee Benefits', difficulty: 'Easy', description: 'A seemingly harmless email about company benefits.' },
  { id: 'tpl_4', name: 'Fake Document Signature', subject: 'Request to Sign: Q1 Performance Review', difficulty: 'Medium', description: 'An email prompting users to click a link to sign a document.' },
  { id: 'tpl_5', name: 'AI Generated Spear Phish', subject: 'Following up on our conversation', difficulty: 'Hard', description: 'Highly personalized email suggested by AI based on employee role.' }
];

export const campaignResults: CampaignResult[] = [
  { userId: 'usr_1', userName: 'Alice Johnson', userAvatar: users[0].avatar, department: 'Marketing', action: 'Clicked', timestamp: '2023-12-02T10:30:00Z' },
  { userId: 'usr_2', userName: 'Bob Williams', userAvatar: users[1].avatar, department: 'Sales', action: 'Reported', timestamp: '2023-12-02T11:00:00Z' },
  { userId: 'usr_3', userName: 'Charlie Brown', userAvatar: users[2].avatar, department: 'IT', action: 'Ignored' },
];

export const recentActivities = [
    { user: users[1], action: 'reported a phishing attempt in campaign "Q4 Security Test".' },
    { user: users[3], action: 'created a new campaign "Finance Dept. Audit".' },
    { user: users[0], action: 'failed the "IT Policy Update" simulation.' },
    { user: users[2], action: 'earned the "Cyber Sentinel" badge.' },
];

export const badges: Badge[] = [
  { id: 'badge_1', name: 'Phish Finder', iconUrl: PlaceHolderImages.find(img => img.id === 'phish-finder-badge')?.imageUrl || '', description: 'Reported your first phishing email.' },
  { id: 'badge_2', name: 'Cyber Sentinel', iconUrl: PlaceHolderImages.find(img => img.id === 'cyber-sentinel-badge')?.imageUrl || '', description: 'Successfully identified 3 consecutive phishing attempts.' },
  { id: 'badge_3', name: 'Eagle Eye', iconUrl: PlaceHolderImages.find(img => img.id === 'eagle-eye-badge')?.imageUrl || '', description: 'Reported a "Hard" difficulty phishing attempt.' },
];

export const reportData = {
  campaignName: 'Q4 Onboarding Security Test',
  userAction: 'Clicked',
  analysis: {
    whatHappened: "You clicked on a suspicious link in a simulated phishing email. The email was designed to look like a legitimate password reset request, but contained several red flags.",
    redFlags: [
      {
        signal: 'Sender Address Mismatch',
        details: 'The sender email was "security@company-login.com" instead of the official "it@company.com".',
        tip: 'Always verify the sender\'s email address, especially for requests involving credentials.'
      },
      {
        signal: 'Urgent and Threatening Language',
        details: 'The subject line "Action Required: Reset Your Corporate Password" creates a false sense of urgency.',
        tip: 'Be skeptical of emails that pressure you to act quickly. Attackers use this tactic to prevent careful inspection.'
      },
      {
        signal: 'Suspicious Link URL',
        details: 'Hovering over the link would have revealed a URL pointing to "http://reset-pw.xyz" instead of your company\'s official portal.',
        tip: 'Before clicking, always hover over links to preview the destination URL. If it looks unfamiliar, don\'t click.'
      }
    ],
    nextSteps: "Review your company's security policy on identifying phishing. No further action is needed for this simulation. Stay vigilant!"
  }
};
