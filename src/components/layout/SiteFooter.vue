<script setup lang="ts">
import { LockKeyhole } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { KH_FOOTER } from '@/data/site'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import facebook from '@/assets/home/icons/facebook.svg'
import xSocial from '@/assets/home/icons/x-social.svg'
import instagram from '@/assets/home/icons/instagram.svg'
import youtube from '@/assets/home/icons/youtube.svg'

/**
 * Figma 18 · Footer, then the demo's own strip: the evaluator's ways in (guide, workspaces,
 * administration), the "not the official website" note and the photo credits.
 * `flush` drops the top margin where the page above ends on the footer's colour (the home page).
 */
defineProps<{ flush?: boolean; compact?: boolean }>()

const { t, l, tx } = useLocalized()
const { to } = useDoor()
// The design file has no account addresses yet, so the marks are shown without links.
const social = [facebook, xSocial, instagram, youtube]
const platform = ['guide', 'track', 'privacy', 'credits', 'app', 'agent', 'partner', 'admin']
</script>

<template>
  <footer v-if="compact" class="kh checkout-footer">
    <div class="kh-main-container">
      <RouterLink :to="to('privacy')">
        <LockKeyhole :size="20" aria-hidden="true" />{{ l('خصوصية بيانات المتبرعين', 'Donor data privacy') }}
      </RouterLink>
      <nav :aria-label="l('روابط الموقع', 'Site links')">
        <RouterLink :to="to('faq')">{{ l('الأسئلة الشائعة', 'Frequently asked questions') }}</RouterLink>
        <RouterLink :to="to('contact')">{{ l('تواصل معنا', 'Contact us') }}</RouterLink>
      </nav>
    </div>
  </footer>
  <footer v-else class="kh site-footer" :class="{ flush }">
    <div class="kh-page main">
      <p class="wordmark">
        <span class="mark"><img :src="logo" alt="" width="376" height="72" /></span>
        <span class="names">
          <span>{{ t('brand.khcf') }}</span>
          <span>{{ t('brand.khcc') }}</span>
        </span>
      </p>

      <nav class="cols" :aria-label="l('روابط الموقع', 'Site links')">
        <section v-for="col in KH_FOOTER" :key="col.title.en" class="col">
          <h2 class="col-title">
            <RouterLink v-if="col.path" :to="to(col.path)">{{ tx(col.title) }}</RouterLink>
            <template v-else>{{ tx(col.title) }}</template>
          </h2>
          <ul class="links">
            <li v-for="link in col.links" :key="link.label.en">
              <RouterLink v-if="link.path" :to="to(link.path)">{{ tx(link.label) }}</RouterLink>
              <span v-else>{{ tx(link.label) }}</span>
            </li>
          </ul>
        </section>
      </nav>

      <hr class="rule" />

      <div class="legal">
        <p class="social" aria-hidden="true">
          <img v-for="icon in social" :key="icon" :src="icon" alt="" width="32" height="32" />
        </p>
        <p class="copyright">
          {{ l('© جميع الحقوق محفوظة لمؤسسة الحسين للسرطان ومركز الحسين للسرطان', '© All rights reserved, King Hussein Cancer Foundation and King Hussein Cancer Center') }}
        </p>
      </div>
    </div>

    <div class="demo">
      <div class="kh-page demo-inner">
        <nav :aria-label="t('footer.platform')">
          <ul class="platform">
            <li v-for="key in platform" :key="key">
              <RouterLink :to="to(key)">{{ t(`footer.${key}`) }}</RouterLink>
            </li>
          </ul>
        </nav>
        <p>{{ t('footer.note') }}</p>
        <p>{{ t('footer.photos') }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.checkout-footer { border-block-start: 1px solid var(--color-kh-line); color: var(--color-kh-primary); }
.checkout-footer > div, .checkout-footer nav, .checkout-footer a { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.checkout-footer > div { min-height: 77px; justify-content: space-between; padding-block: 16px; }
.checkout-footer a:hover { text-decoration: underline; }
@media print { .checkout-footer { display: none; } }
.site-footer {
  margin-top: clamp(56px, 8vw, 96px);
  background: var(--color-kh-footer);
  color: var(--color-kh-sky);
}
.site-footer.flush {
  margin-top: 0;
}
.site-footer :focus-visible {
  outline-color: #fff;
}
.main {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-block: 28px;
}

.wordmark {
  display: flex;
  align-items: center;
  gap: 16px;
}
/* The KHCC emblem: the logo's last 72px, on a white tile. */
.mark {
  flex: none;
  width: 48px;
  height: 48px;
  overflow: hidden;
  border-radius: var(--radius-kh-4);
  background: #fff;
}
.mark img {
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
  object-position: right center;
}
.names {
  display: grid;
  font-size: 1rem;
  line-height: 1.625rem;
  font-weight: 700;
  color: #fff;
}

.cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 25px;
}
.col {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-inline-start: 6px;
}
.col:nth-child(even)::before {
  content: '';
  position: absolute;
  inset-inline-start: -13px;
  top: 21px;
  width: 1px;
  height: 74px;
  background: rgb(255 255 255 / 0.65);
}
.col-title {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: #fff;
}
.links {
  display: grid;
  gap: 8px;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 500;
}
.col-title a:hover,
.links a:hover {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.rule {
  height: 1px;
  border: 0;
  background: rgb(255 255 255 / 0.65);
}
.legal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}
.social {
  display: flex;
  gap: 16px;
}
.social img {
  width: 24px;
  height: 24px;
}
.copyright {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 500;
}

/* The demo's own strip, under the designed footer. */
.demo {
  background: rgb(0 0 0 / 0.2);
  font-size: 0.8125rem;
  line-height: 1.8;
}
.demo-inner {
  display: grid;
  gap: 6px;
  padding-block: 16px 24px;
}
.platform {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  margin-bottom: 4px;
  font-size: 0.875rem;
  font-weight: 700;
}
.platform a {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
}
.platform a:hover {
  color: #fff;
  text-decoration: underline;
}

/* Desktop: Web / Footer / Desktop, 1440 × 347 on 96px margins. */
@media (width >= 64rem) {
  .main {
    gap: 20px;
    padding-block: 26px;
  }
  .mark {
    width: 72px;
    height: 72px;
  }
  .names {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .cols {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    column-gap: 49px;
  }
  .col {
    padding-inline-start: 36px;
  }
  .col:nth-child(even)::before {
    content: none;
  }
  .col:not(:first-child)::before {
    content: '';
    position: absolute;
    inset-inline-start: -25px;
    top: 18px;
    width: 1px;
    height: 94px;
    background: rgb(255 255 255 / 0.65);
  }
  .col-title {
    font-size: var(--text-kh-emphasis);
    line-height: var(--text-kh-emphasis--line-height);
  }
  .links {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .legal {
    flex-direction: row-reverse;
    gap: 24px;
    text-align: start;
  }
  .social {
    gap: 24px;
  }
  .social img {
    width: 32px;
    height: 32px;
  }
  .copyright {
    flex: 1;
    font-size: var(--text-kh-small);
    line-height: var(--text-kh-small--line-height);
  }
}

@media (48rem <= width < 64rem) {
  .cols { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .col { padding-inline-start: 0; }
  .col::before { display: none; }
  .legal { flex-direction: row-reverse; justify-content: space-between; }
  .main { gap: 18px; padding-block: 22px; }
}
</style>
