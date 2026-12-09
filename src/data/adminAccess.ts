export type AdminCapability = 'finance' | 'edit' | 'publish' | 'integrations' | 'users' | 'audit' | 'reports'

export const adminRoles = {
  supervisor: { ar: 'مشرف الإدارة', en: 'Admin supervisor', permissions: ['finance', 'edit', 'publish', 'integrations', 'users', 'audit', 'reports'] },
  finance: { ar: 'مشرف المالية', en: 'Finance supervisor', permissions: ['finance', 'audit', 'reports'] },
  editor: { ar: 'محرّر المحتوى', en: 'Content editor', permissions: ['edit'] },
  publisher: { ar: 'مراجع وناشر المحتوى', en: 'Content reviewer and publisher', permissions: ['publish'] },
  technical: { ar: 'مسؤول التكاملات', en: 'Integration operator', permissions: ['integrations', 'audit'] },
} satisfies Record<string, { ar: string; en: string; permissions: AdminCapability[] }>

export type AdminRole = keyof typeof adminRoles

export const adminSections = {
  dashboard: { ar: 'المؤشرات', en: 'Overview' },
  transactions: { ar: 'المعاملات', en: 'Transactions', access: ['finance'] },
  reconciliation: { ar: 'التسوية والعهدة', en: 'Cash reconciliation', access: ['finance'] },
  channels: { ar: 'الوكلاء والوسطاء', en: 'Agents and partners', access: ['finance', 'users'] },
  content: { ar: 'المحتوى', en: 'Content workflow', access: ['edit', 'publish'] },
  campaigns: { ar: 'مصنع الحملات', en: 'Campaign factory', access: ['publish'] },
  integrations: { ar: 'التكاملات', en: 'Integration catalogue', access: ['integrations'] },
  users: { ar: 'المستخدمون والأدوار', en: 'Users and roles', access: ['users'] },
  audit: { ar: 'التدقيق', en: 'Audit log', access: ['audit'] },
  reports: { ar: 'التقارير', en: 'Reports', access: ['reports'] },
  seo: { ar: 'النطاقات وإعادة التوجيه', en: 'Domains and redirects', access: ['integrations'] },
  monitoring: { ar: 'المراقبة', en: 'Monitoring', access: ['integrations'] },
  ai: { ar: 'حوكمة المساعد', en: 'Assistant governance', access: ['integrations'] },
} satisfies Record<string, { ar: string; en: string; access?: AdminCapability[] }>
