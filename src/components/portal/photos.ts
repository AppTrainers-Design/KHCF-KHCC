import layla from '@/assets/pages/main/doctor-layla.png'
import yazan from '@/assets/pages/main/doctor-yazan.png'
import salma from '@/assets/pages/main/doctor-salma.png'
import type { DoctorId } from '@/data/khPortal'

/** The care team's portraits: the same Figma photos the doctor pages use (matched by image hash). */
export const DOCTOR_PHOTOS: Record<DoctorId, string> = { layla, yazan, salma }
