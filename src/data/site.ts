/**
 * Site map shared by the header, menu and footer. Paths are relative to the locale root
 * (`/ar` or `/en`); `''` is the KHCF home and `khcc` the KHCC home on the same platform.
 */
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
