import { useLocalized } from './useLocalized'
import { specialties } from '@/data/home'
import type { Doctor } from '@/data/doctors'
import type { Plate } from '@/data/home'

/** Labels for the demo doctors' directory, in the visitor's language. */
export function useDoctors() {
  const { t, tx } = useLocalized()

  const specialtyName = (id: string) => {
    const s = specialties.find((x) => x.id === id)
    return s ? tx(s.name) : id
  }
  const rank = (d: Doctor) => t(`doctors.rank.${d.rank}${d.f ? 'F' : ''}`)
  const role = (d: Doctor) => `${rank(d)} · ${specialtyName(d.specialty)}`
  const languages = (d: Doctor) => d.languages.map((l) => t(`doctors.lang.${l}`)).join('، ')
  const days = (d: Doctor) => d.clinics.map((c) => t(`doctors.day.${c}`)).join('، ')
  const plate = (d: Doctor): Plate => [
    'KHCC',
    { ar: 'ملف تجريبي', en: 'Demo profile' },
    d.newPatients ? { ar: 'يستقبل مرضى جدداً', en: 'New patients' } : { ar: 'بالتحويل فقط', en: 'By referral' },
  ]
  return { specialtyName, rank, role, languages, days, plate }
}
