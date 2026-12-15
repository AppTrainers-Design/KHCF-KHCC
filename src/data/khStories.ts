/**
 * Figma 51 · من نحن والاعتمادات, 63 · قصص التعافي and the three story pages 64, 101 and 102
 * (page "04 · Web / AR · Desktop"). Arabic is verbatim from the design; the English is written for the demo.
 * `to` is a Figma prototype destination (frame id, resolved through khTarget) or a site path.
 */
import type { L10n } from '@/composables/useLocalized'
import { KH_PHOTOS as photos } from './khPhotos'
import training from '@/assets/pages/main/training.png'

const t = (ar: string, en: string): L10n => ({ ar, en })

export type StoryId = 'first-day-back' | 'bedtime-story' | 'end-of-the-corridor'

export interface Story {
  id: StoryId
  frame: string
  photo: string
  category: L10n
  title: L10n
  summary: L10n
  /** Reading column: paragraphs, with the pull quote after the second one. */
  before: L10n[]
  quote: L10n
  after: L10n[]
  related: { label: L10n; to: string }
  next: StoryId
}

export const storyGallery = {
  frame: '65:1547',
  title: t('قصص الأمل', 'Stories of hope'),
  lede: t('حكايات من المدرسة والبيت وممرّات المركز.', 'Stories from school, from home and from the Center’s corridors.'),
  crumb: { label: t('الدليل الإعلامي', 'Media guide'), path: 'media' },
  read: t('اقرأ القصة', 'Read the story'),
  note: t('قصص وصور توضيحية لأغراض التصميم.', 'Illustrative stories and photos, for the design only.'),
  kind: t('قصة توضيحية', 'Illustrative story'),
  nextLabel: t('القصة التالية', 'Next story'),
  all: t('كل القصص', 'All stories'),
}

export const stories: Story[] = [
  {
    id: 'first-day-back', frame: '65:1548', photo: photos.school,
    category: t('العودة إلى المدرسة', 'Back to school'),
    title: t('أول يوم بعد الغياب', 'The first day back'),
    summary: t('في جيب الحقيبة ورقة صغيرة طوتها صديقتها أربع مرات.', 'In the bag’s pocket, a small note her friend had folded four times.'),
    before: [
      t('منذ المساء، رتّبت ليان أقلامها على الطاولة. وضعت الأزرق في المقلمة، ثم أخرجته. كان هدية من صديقتها في آخر يوم قبل أن تغيب عن المدرسة للعلاج.',
        'Since the evening before, Layan had been arranging her pens on the table. She put the blue one in her pencil case, then took it out again. It was a present from her friend on her last day at school before she left for treatment.'),
      t('عند باب الصف، أشارت لها صديقتها إلى المقعد المجاور. فتحت ليان حقيبتها لتضع فيها علبة الألوان، فوجدت ورقة مطويّة بخط تعرفه.',
        'At the classroom door, her friend pointed her to the seat next to hers. Layan opened her bag to put her colours away and found a folded note in handwriting she knew.'),
    ],
    quote: t('«تركت لكِ المقعد قرب الشباك.»', '“I saved you the seat by the window.”'),
    after: [
      t('قلبت ليان الورقة ورسمت على ظهرها شمسًا صغيرة بالقلم الأزرق. دفعتها إلى صديقتها، وفتحتا الكتاب معًا على الصفحة نفسها.',
        'Layan turned the note over and drew a small sun on the back with the blue pen. She slid it across to her friend, and they opened the book together at the same page.'),
    ],
    related: { label: t('حملة العودة إلى المدرسة', 'Back to School campaign'), to: '51:2662' },
    next: 'bedtime-story',
  },
  {
    id: 'bedtime-story', frame: '86:4004', photo: photos.giving,
    category: t('دعم العائلة', 'Family support'),
    title: t('حكاية قبل النوم', 'A bedtime story'),
    summary: t('كيف بقي موعد الحكاية ثابتًا بين البيت وغرفة المستشفى؟', 'How did story time stay the same at home and in the hospital room?'),
    before: [
      t('كان آدم يختار كل ليلة كتابًا من الرف، ويترك لأمّه مهمة اختراع نهاية جديدة. وفي أول ليلة قضاها في المستشفى، تذكّر الاثنان أن الكتاب بقي في البيت.',
        'Every night Adam chose a book from the shelf and left his mother to invent a new ending. On his first night in hospital, the two of them remembered that the book was still at home.'),
      t('أرسلت أخته صورة الغلاف وسجّلت بصوتها الصفحة الأولى. وحين وصلت إلى اسم البطل، توقفت وتركت لأخيها أن يختار له اسمًا جديدًا.',
        'His sister sent a photo of the cover and recorded the first page in her own voice. When she reached the hero’s name, she stopped and let her brother choose a new one.'),
    ],
    quote: t('«اليوم سأحكي لكم أنا.»', '“Tonight, I’ll tell the story.”'),
    after: [
      t('قرّب آدم الهاتف وبدأ يروي مغامرة قطّ يبحث عن وسادته. ومن يومها، صارت أخته تُرسل بداية الحكاية كل مساء وتنتظر منه النهاية.',
        'Adam pulled the phone closer and began the adventure of a cat looking for its pillow. Since that day, his sister sends the start of a story every evening and waits for him to finish it.'),
    ],
    related: { label: t('الدعم النفسي والاجتماعي', 'Psychosocial support'), to: '65:1572' },
    next: 'end-of-the-corridor',
  },
  {
    id: 'end-of-the-corridor', frame: '86:4088', photo: photos.vol,
    category: t('التطوّع', 'Volunteering'),
    title: t('حتى آخر الممرّ', 'To the end of the corridor'),
    summary: t('في أول يوم تطوّع، غيّر سؤال صغير طريقة استقبال الزوّار.', 'On a first day of volunteering, one small question changed how visitors are welcomed.'),
    before: [
      t('في صباح يومها الأول، حفظت نور أسماء العيادات وأرقام الطوابق. ووقفت قرب المدخل مستعدّة لأن تدلّ كل زائر على وجهته.',
        'On the morning of her first day, Nour learned the names of the clinics and the floor numbers by heart. She stood near the entrance, ready to point every visitor the right way.'),
      t('سألتها سيّدة تحمل ملفًا عن مكان الاستقبال. أشارت نور إلى آخر الممرّ، لكن السيّدة بقيت مكانها تنظر إلى اللوحات. وبصوت هادئ، طلبت منها أن ترافقها.',
        'A woman holding a file asked her where reception was. Nour pointed to the end of the corridor, but the woman stayed where she was, looking at the signs. Quietly, she asked Nour to walk with her.'),
    ],
    quote: t('«ممكن نمشي سوا؟»', '“Could we walk there together?”'),
    after: [
      t('سارتا جنبًا إلى جنب. وعندما رجعت نور إلى المدخل، غيّرت الجملة التي كانت قد تدرّبت عليها طوال الطريق. صارت تسأل الزائر إن كان يحبّ أن ترافقه.',
        'They walked side by side. When Nour came back to the entrance, she changed the sentence she had practised all the way there. Now she asks each visitor whether they would like her to walk with them.'),
    ],
    related: { label: t('فرص التطوّع', 'Volunteering opportunities'), to: '65:1549' },
    next: 'first-day-back',
  },
]

/** The gallery lists the stories in the design's order: school, family, volunteering (right to left). */
export const storyById = (id: string) => stories.find((s) => s.id === id)

export const about = {
  frame: '65:1535',
  title: t('من نحن', 'About us'),
  subtitle: t('مؤسسة ومركز الحسين للسرطان', 'King Hussein Cancer Foundation and Center'),
  lede: t('نعمل معًا ليحصل كل مريض سرطان على الرعاية والدعم. تُسخّر المؤسسة التبرّعات لدعم المرضى، ويقدّم المركز الرعاية الطبية المتخصّصة.',
    'We work together so that every cancer patient gets care and support. The Foundation puts donations to work for patients, and the Center provides specialist medical care.'),
  photo: photos.campus,
  photoAlt: t('مبنى مركز الحسين للسرطان في عمّان', 'The King Hussein Cancer Center building in Amman'),
  links: [
    { label: t('دور المؤسسة وبرامج الدعم', 'The Foundation’s role and support programs'), to: '51:226' },
    { label: t('خدمات المركز والرعاية الطبية', 'The Center’s services and medical care'), to: '51:478' },
    { label: t('الجوائز والاعتمادات', 'Awards and accreditations'), to: '#awards' },
  ],
  awards: {
    title: t('الجوائز والاعتمادات', 'Awards and accreditations'),
    lede: t('اختر سنة لاستكشاف إنجازات المركز.', 'Choose a year to explore the Center’s achievements.'),
    source: t('المصدر على موقع المركز', 'Source on the Center’s website'),
    // The design lays the years right to left from 2006; the reader starts on 2006 (Milestone / 2006).
    milestones: [
      { year: '2006', body: 'JCI', photo: photos.clinic,
        title: t('اعتماد دولي لجودة الرعاية', 'International accreditation for quality of care'),
        text: t('أصبح مركز الحسين للسرطان أول مركز في الأردن يحصل على اعتماد اللجنة الدولية المشتركة لمؤسسات الرعاية الصحية.',
          'King Hussein Cancer Center became the first centre in Jordan to be accredited by Joint Commission International.'),
        url: 'https://www.khcc.jo/ar/accreditations' },
      { year: '2017', body: 'CTTTP', photo: training,
        title: t('ريادة في تدريب المختصين', 'Leading the way in training specialists'),
        text: t('حصل برنامج التدريب على علاج إدمان التبغ على الاعتماد الدولي، ليكون أول برنامج يحصل عليه خارج الولايات المتحدة.',
          'The tobacco treatment training program was internationally accredited, the first program outside the United States to be so.'),
        url: 'https://www.khcc.jo/ar/accreditations' },
      { year: '2019', body: 'MAGNET', photo: photos.nurse,
        title: t('تميّز عالمي في التمريض', 'World-class nursing'),
        text: t('أصبح مركز الحسين للسرطان أول مركز لعلاج السرطان خارج الولايات المتحدة ينال تقدير ماجنت للتميّز في التمريض.',
          'King Hussein Cancer Center became the first cancer centre outside the United States to earn Magnet recognition for nursing excellence.'),
        url: 'https://www.khcc.jo/ar/nursing' },
      { year: '2024', body: 'MAGNET', photo: training,
        title: t('ماجنت للمرة الثانية', 'Magnet for the second time'),
        text: t('نال فريق التمريض في مركز الحسين للسرطان تقدير ماجنت للمرة الثانية، بعد خمس سنوات من حصوله عليه للمرة الأولى.',
          'The nursing team at King Hussein Cancer Center earned Magnet recognition for the second time, five years after the first.'),
        url: 'https://www.khcc.jo/ar/nursing' },
    ],
    glossaryTitle: t('ماذا تعني هذه الاعتمادات؟', 'What do these accreditations mean?'),
    // Definition list, right to left: JCI, MAGNET, AAHRPP.
    glossary: [
      { term: 'JCI', text: t('جودة الرعاية الصحية وسلامة المرضى', 'Quality of healthcare and patient safety') },
      { term: 'MAGNET', text: t('التميّز في التمريض ورعاية المرضى', 'Excellence in nursing and patient care') },
      { term: 'AAHRPP', text: t('حماية المشاركين في الأبحاث العلمية', 'Protecting people who take part in research') },
    ],
  },
  governance: {
    title: t('الحوكمة والشفافية', 'Governance and transparency'),
    links: [
      { label: t('الإدارة والحوكمة', 'Management and governance'), to: '65:1536' },
      { label: t('التقارير السنوية', 'Annual reports'), to: '65:1538' },
    ],
  },
}
