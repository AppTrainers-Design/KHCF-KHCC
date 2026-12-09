import type { L10n } from '@/composables/useLocalized'

/**
 * Demo doctors' directory. Every profile is invented for the demo: the names are initials only,
 * and none of them is a real KHCC physician. The live directory comes from the Center's HR and
 * credentialing records.
 */
export type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu'

export interface Doctor {
  id: string
  name: L10n
  /** For Arabic grammatical agreement in the generated title. */
  f?: boolean
  rank: 'consultant' | 'specialist'
  specialty: string
  focus: L10n[]
  languages: ('ar' | 'en' | 'fr' | 'de')[]
  clinics: Weekday[]
  newPatients: boolean
}

export const doctors: Doctor[] = [
  {
    id: 'salma-n',
    name: { ar: 'د. سلمى ن.', en: 'Dr Salma N.' },
    f: true,
    rank: 'consultant',
    specialty: 'adult',
    focus: [
      { ar: 'أورام الثدي', en: 'Breast cancer' },
      { ar: 'العلاج الموجّه', en: 'Targeted therapy' },
    ],
    languages: ['ar', 'en'],
    clinics: ['sun', 'tue'],
    newPatients: true,
  },
  {
    id: 'omar-h',
    name: { ar: 'د. عمر ح.', en: 'Dr Omar H.' },
    rank: 'consultant',
    specialty: 'adult',
    focus: [
      { ar: 'أورام الجهاز الهضمي', en: 'Gastrointestinal cancers' },
      { ar: 'أورام الكبد', en: 'Liver cancers' },
    ],
    languages: ['ar', 'en'],
    clinics: ['mon', 'wed'],
    newPatients: false,
  },
  {
    id: 'rana-k',
    name: { ar: 'د. رنا ك.', en: 'Dr Rana K.' },
    f: true,
    rank: 'specialist',
    specialty: 'adult',
    focus: [
      { ar: 'أورام الرئة والصدر', en: 'Lung and thoracic cancers' },
      { ar: 'العلاج المناعي', en: 'Immunotherapy' },
    ],
    languages: ['ar', 'en', 'fr'],
    clinics: ['sun', 'thu'],
    newPatients: true,
  },
  {
    id: 'lina-a',
    name: { ar: 'د. لينا ع.', en: 'Dr Lina A.' },
    f: true,
    rank: 'consultant',
    specialty: 'pediatric',
    focus: [
      { ar: 'ابيضاض الدم لدى الأطفال', en: 'Childhood leukaemia' },
      { ar: 'المتابعة بعد العلاج', en: 'Survivorship follow-up' },
    ],
    languages: ['ar', 'en'],
    clinics: ['sun', 'mon', 'wed'],
    newPatients: true,
  },
  {
    id: 'yazan-m',
    name: { ar: 'د. يزن م.', en: 'Dr Yazan M.' },
    rank: 'specialist',
    specialty: 'pediatric',
    focus: [
      { ar: 'أورام الدماغ لدى الأطفال', en: 'Paediatric brain tumours' },
      { ar: 'الأورام الصلبة', en: 'Solid tumours' },
    ],
    languages: ['ar', 'en'],
    clinics: ['tue', 'thu'],
    newPatients: true,
  },
  {
    id: 'hani-s',
    name: { ar: 'د. هاني س.', en: 'Dr Hani S.' },
    rank: 'consultant',
    specialty: 'bmt',
    focus: [
      { ar: 'زراعة الخلايا الجذعية', en: 'Stem-cell transplant' },
      { ar: 'الأورام اللمفاوية', en: 'Lymphoma' },
    ],
    languages: ['ar', 'en', 'de'],
    clinics: ['mon', 'thu'],
    newPatients: false,
  },
  {
    id: 'dana-q',
    name: { ar: 'د. دانة ق.', en: 'Dr Dana Q.' },
    f: true,
    rank: 'specialist',
    specialty: 'bmt',
    focus: [
      { ar: 'ابيضاض الدم لدى البالغين', en: 'Adult leukaemia' },
      { ar: 'الورم النقوي المتعدد', en: 'Multiple myeloma' },
    ],
    languages: ['ar', 'en'],
    clinics: ['sun', 'wed'],
    newPatients: true,
  },
  {
    id: 'khaled-t',
    name: { ar: 'د. خالد ط.', en: 'Dr Khaled T.' },
    rank: 'consultant',
    specialty: 'surgery',
    focus: [
      { ar: 'جراحة أورام الثدي', en: 'Breast surgery' },
      { ar: 'الجراحة الترميمية', en: 'Reconstructive surgery' },
    ],
    languages: ['ar', 'en'],
    clinics: ['tue'],
    newPatients: true,
  },
  {
    id: 'noor-b',
    name: { ar: 'د. نور ب.', en: 'Dr Noor B.' },
    f: true,
    rank: 'consultant',
    specialty: 'surgery',
    focus: [
      { ar: 'جراحة أورام الجهاز الهضمي', en: 'Gastrointestinal surgery' },
      { ar: 'الجراحة طفيفة التوغل', en: 'Minimally invasive surgery' },
    ],
    languages: ['ar', 'en', 'fr'],
    clinics: ['mon', 'wed'],
    newPatients: false,
  },
  {
    id: 'sami-r',
    name: { ar: 'د. سامي ر.', en: 'Dr Sami R.' },
    rank: 'consultant',
    specialty: 'radiation',
    focus: [
      { ar: 'العلاج الإشعاعي الموجّه بالصور', en: 'Image-guided radiotherapy' },
      { ar: 'أورام الرأس والعنق', en: 'Head and neck cancers' },
    ],
    languages: ['ar', 'en'],
    clinics: ['sun', 'tue', 'thu'],
    newPatients: true,
  },
  {
    id: 'maya-d',
    name: { ar: 'د. مايا د.', en: 'Dr Maya D.' },
    f: true,
    rank: 'specialist',
    specialty: 'radiation',
    focus: [
      { ar: 'العلاج الإشعاعي للأطفال', en: 'Paediatric radiotherapy' },
      { ar: 'الجراحة الإشعاعية', en: 'Radiosurgery' },
    ],
    languages: ['ar', 'en'],
    clinics: ['mon', 'wed'],
    newPatients: true,
  },
  {
    id: 'faris-j',
    name: { ar: 'د. فارس ج.', en: 'Dr Faris J.' },
    rank: 'consultant',
    specialty: 'imaging',
    focus: [
      { ar: 'التصوير المقطعي بالإصدار البوزيتروني', en: 'PET-CT' },
      { ar: 'الأشعة التداخلية', en: 'Interventional radiology' },
    ],
    languages: ['ar', 'en'],
    clinics: ['sun', 'mon', 'tue', 'wed', 'thu'],
    newPatients: false,
  },
]

export const doctorById = (id: string) => doctors.find((d) => d.id === id)
