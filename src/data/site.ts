/**
 * Site map shared by the header, menu and footer. Paths are relative to the locale root
 * (`/ar` or `/en`); `''` is the KHCF home and `khcc` the KHCC home on the same platform.
 */
import type { L10n } from '@/composables/useLocalized'

export type Door = 'khcf' | 'khcc'

export interface NavItem {
  /** i18n key under `nav.<door>.` */
  key: string
  path: string
  /** Shown in the menu and footer, not in the header bar. */
  menuOnly?: boolean
}

export const DOMAINS: Record<Door, string> = { khcf: 'khcf.jo', khcc: 'khcc.jo' }

export const HOME_PATH: Record<Door, string> = { khcf: '', khcc: 'khcc' }

export const NAV: Record<Door, NavItem[]> = {
  khcf: [
    { key: 'donate', path: 'donate' },
    { key: 'cci', path: 'cci' },
    { key: 'campaigns', path: 'campaigns' },
    { key: 'involved', path: 'get-involved' },
    { key: 'jbcp', path: 'jbcp', menuOnly: true },
    { key: 'about', path: 'about' },
  ],
  khcc: [
    { key: 'doctors', path: 'khcc/doctors' },
    { key: 'services', path: 'khcc/services' },
    { key: 'patients', path: 'khcc/patients' },
    { key: 'international', path: 'khcc/international', menuOnly: true },
    { key: 'research', path: 'khcc/research' },
    { key: 'academy', path: 'khcc/academy' },
  ],
}

/** Footer-only links for the KHCF column (the header keeps its list short). */
export const NAV_KHCF_EXTRA: NavItem[] = [{ key: 'news', path: 'news' }]

/** Which institution a path belongs to: everything under `khcc` is the Center's door. */
export function doorOf(path: string): Door {
  return /^\/(ar|en)\/khcc(\/|$)/.test(path) ? 'khcc' : 'khcf'
}

/**
 * The joint header from the Figma file (01 · Header), in reading order. Figma prototype targets:
 * 04 · Patient Services, 11 · Donate, 47 · عن السرطان (no demo page yet: the "being built" plaque),
 * 17 · Research, 51 · من نحن.
 */
export const KH_NAV: { label: L10n; path: string }[] = [
  { label: { ar: 'خدمات المرضى', en: 'Patient services' }, path: 'khcc/patients' },
  { label: { ar: 'التبرّع والدعم', en: 'Donate & support' }, path: 'donate' },
  { label: { ar: 'عن السرطان', en: 'About cancer' }, path: 'about-cancer' },
  { label: { ar: 'الأبحاث والتعليم', en: 'Research & education' }, path: 'khcc/research' },
  { label: { ar: 'من نحن', en: 'About us' }, path: 'about' },
]

/** Figma 26 · بوابة المرضى → the demo's My KHCC hand-over page. */
export const KH_PORTAL: { label: L10n; path: string } = {
  label: { ar: 'بوابة المرضى', en: 'Patient portal' },
  path: 'khcc/patients/portal',
}

export interface FooterColumn {
  title: L10n
  path?: string
  links: { label: L10n; path?: string }[]
}

/**
 * Figma 18 · Footer, in reading order (right to left in Arabic). Paths follow the prototype's
 * links to the nearest demo page; contact and FAQ have none yet (the "being built" plaque), and
 * "the Foundation in America" carries no link in the design.
 */
export const KH_FOOTER: FooterColumn[] = [
  {
    title: { ar: 'خدمات المرضى', en: 'Patient services' },
    path: 'khcc/patients',
    links: [
      { label: { ar: 'بوابة المرضى', en: 'Patient portal' }, path: 'khcc/patients/portal' },
      { label: { ar: 'المواعيد', en: 'Appointments' }, path: 'khcc/patients/portal/appointments' },
      { label: { ar: 'دليل الأطباء', en: 'Find a doctor' }, path: 'khcc/doctors' },
    ],
  },
  {
    title: { ar: 'التبرّع والدعم', en: 'Donate & support' },
    path: 'donate',
    links: [
      { label: { ar: 'طرق التبرّع', en: 'Ways to give' }, path: 'donate' },
      { label: { ar: 'التبرّع الشهري', en: 'Monthly giving' }, path: 'donate?freq=monthly' },
      { label: { ar: 'التطوّع', en: 'Volunteer' }, path: 'get-involved/siwar' },
    ],
  },
  {
    title: { ar: 'روابط سريعة', en: 'Quick links' },
    links: [
      { label: { ar: 'من نحن', en: 'About us' }, path: 'about' },
      { label: { ar: 'سياسة الخصوصية', en: 'Privacy policy' }, path: 'privacy' },
      { label: { ar: 'إمكانية الوصول', en: 'Accessibility' }, path: 'guide' },
    ],
  },
  {
    title: { ar: 'تواصل معنا', en: 'Contact us' },
    path: 'contact',
    links: [
      { label: { ar: 'موقع المركز', en: 'Finding the Center' }, path: 'khcc/patients/visitors' },
      { label: { ar: 'الأسئلة الشائعة', en: 'FAQs' }, path: 'faq' },
      { label: { ar: 'المؤسسة في أمريكا', en: 'The Foundation in America' } },
    ],
  },
]
