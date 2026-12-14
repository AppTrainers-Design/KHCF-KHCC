import campus from '@/assets/home/about-hospital.png'
import giving from '@/assets/home/donation-giving.png'
import school from '@/assets/home/campaign-school.png'
import health from '@/assets/home/insurance-family.png'
import desk from '@/assets/home/service-visit.png'
import pink from '@/assets/home/prevention-ribbon.png'
import aware from '@/assets/home/news-awareness.png'
import lab from '@/assets/home/news-lab.png'
import nurse from '@/assets/home/prevention-periodic.png'
import research from '@/assets/home/research-cells.png'
import walk from '@/assets/home/prevention-walk.png'
import vol from '@/assets/home/siwar-volunteers.png'
import clinic from '@/assets/home/service-clinic.png'
import machine from '@/assets/home/service-detection.png'
import radio from '@/assets/home/news-radiation.png'
import therapy from '@/assets/home/service-support.png'
import story from '@/assets/pages/story-video.jpg'
import child from '@/assets/pages/child-play.jpg'
import reception from '@/assets/pages/reception.jpg'
import training from '@/assets/pages/training.jpg'
import consult from '@/assets/pages/physician-wide.jpg'
import yazan from '@/assets/pages/doctor-yazan.jpg'
import salma from '@/assets/pages/doctor-salma.jpg'
import omar from '@/assets/pages/doctor-omar.jpg'
import type { Photo } from './khPages'

/** The Figma file's photos (matched by image hash), as the site's assets. */
export const KH_PHOTOS: Record<Photo, string> = {
  campus, giving, school, health, desk, pink, aware, lab, nurse, research, story, walk, vol, clinic,
  machine, radio, therapy, child, reception, training, consult, yazan, salma, omar,
}
