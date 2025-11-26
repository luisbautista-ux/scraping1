# **App Name**: PhishDefender Onboard

## Core Features:

- Campaign Management: Create, edit, and schedule phishing simulation campaigns with customizable templates and target employee selection. Includes setting campaign difficulty.
- Automated Email Simulation: Cloud Function to send realistic phishing emails based on campaign settings, with unique trackable links for each user. Also includes handling of email templates with variable substitution.
- User Action Tracking: Record email opens, link clicks, and phishing reports in Firestore, associated with user and campaign data.
- Dashboard & Metrics: Display key metrics on a dashboard for HR/Cybersecurity, including click rates, report rates, and trends over time. Enables filtering and drill-down by campaign and employee cohort.
- Personalized Reporting: Generate individualized reports for employees, summarizing their actions, highlighting missed signals, and providing improvement suggestions, after a phishing campaign is completed. This report is available on a webpage for them to view.
- Gamified Ranking System: Implement internal phishing detection rankings, awarding digital badges for achieving security milestones, and provide area leaders with team performance reports.
- AI-Powered Template Recommendation: Use a tool to suggest optimal phishing email templates based on employee roles and departments to improve effectiveness and training.

## Style Guidelines:

- Primary color: Deep sky blue (#329DFF) for trust and security.
- Background color: Light blue (#E5F3FF), a muted tone of the primary color.
- Accent color: Seafoam Green (#74EBD5) for positive feedback and rewards, approximately 30 degrees to the 'left' of blue.
- Font pairing: 'Space Grotesk' (sans-serif) for headlines and 'Inter' (sans-serif) for body text.
- Use clear, intuitive icons representing email, security, and user actions.
- Mobile-first, responsive design adaptable to various devices.
- Subtle animations and transitions to enhance user experience when interacting with dashboards or viewing reports.