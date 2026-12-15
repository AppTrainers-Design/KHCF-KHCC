import type { L10n } from '@/composables/useLocalized'
import layla from '@/assets/pages/main/doctor-layla.png'
import yazan from '@/assets/pages/main/doctor-yazan.png'
import salma from '@/assets/pages/main/doctor-salma.png'
import omar from '@/assets/pages/main/doctor-omar.png'

const t = (ar: string, en: string): L10n => ({ ar, en })

export const breastTeam = [
  { id: 'layla-al-khatib', name: t('د. ليلى الخطيب', 'Dr Layla Al-Khatib'), role: t('استشارية طب الأورام', 'Consultant medical oncologist'), focus: t('أورام الثدي', 'Breast cancer'), specialty: 'adult', photo: layla, f: true },
  { id: 'yazan-al-masri', name: t('د. يزن المصري', 'Dr Yazan Al-Masri'), role: t('استشاري الجراحة', 'Consultant surgeon'), focus: t('جراحة الثدي', 'Breast surgery'), specialty: 'surgery', photo: yazan, f: false },
  { id: 'salma-nasser', name: t('د. سلمى ناصر', 'Dr Salma Nasser'), role: t('استشارية العلاج الإشعاعي', 'Consultant radiation oncologist'), focus: t('الأورام الإشعاعية', 'Radiation oncology'), specialty: 'radiation', photo: salma, f: true },
  { id: 'omar-issa', name: t('د. عمر عيسى', 'Dr Omar Issa'), role: t('أخصائي الأشعة التشخيصية', 'Diagnostic radiology specialist'), focus: t('تصوير الثدي', 'Breast imaging'), specialty: 'imaging', photo: omar, f: false },
]
