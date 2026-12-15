<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { insurance } from '@/data/landing'
import family from '@/assets/home/insurance-family.png'
import silhouette from '@/assets/home/insurance-mask.svg'

/** Figma 11 · Cancer care insurance: the CCI cover, to subscribe or renew. */
const { tx, l } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="insurance" aria-labelledby="home-insurance">
    <div class="inner">
      <div class="coverage">
        <h2 id="home-insurance" class="kh-title">{{ tx(insurance.title) }}</h2>
        <p class="lede">{{ tx(insurance.lede) }}</p>
        <div class="choices">
          <RouterLink :to="to(insurance.subscribe.path)" class="kh-btn kh-btn--primary choice">{{ tx(insurance.subscribe.label) }}</RouterLink>
          <RouterLink :to="to(insurance.renew.path)" class="kh-btn choice outline">{{ tx(insurance.renew.label) }}</RouterLink>
        </div>
      </div>
      <div class="illustration">
        <!-- JSON.stringify quotes the URL: Vite inlines small SVGs as data URIs full of single quotes. -->
        <div class="shield" :style="{ '--silhouette': `url(${JSON.stringify(silhouette)})` }">
          <img
            :src="family"
            :alt="l('عائلة أمام درع يرمز إلى التأمين ضد السرطان', 'A family in front of a shield standing for cancer care insurance')"
            width="333"
            height="201"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* KHCC / Insurance / Mist */
.insurance {
  background: linear-gradient(to right, #e7f3fe, #eff7ff);
}
.inner {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 24px 16px 0;
}
.coverage {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 24px;
}
.lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  max-width: 540px;
}
.choice {
  min-height: 50px;
  font-size: 1.0625rem;
}
.outline {
  border: 1px solid var(--color-kh-primary);
  background: #fff;
  color: var(--color-kh-primary);
}
.outline:hover {
  background: var(--color-kh-fog);
}
.illustration {
  display: flex;
  justify-content: center;
}
.shield {
  width: 283px;
  aspect-ratio: 496.17 / 299.49;
  mask: var(--silhouette) no-repeat 0 0 / 100% 100%;
}
.shield img {
  width: 100%;
  height: 100%;
  border-radius: 23.84px;
  object-fit: contain;
}

@media (width >= 40rem) {
  .shield {
    width: min(100%, 496.17px);
  }
}
@media (width >= 48rem) {
  .inner {
    flex-direction: row;
    align-items: flex-end;
    gap: 48px;
    padding: 0 72px;
  }
  .coverage {
    flex: 1 1 0;
    min-width: 0;
    gap: 16px;
    padding-block: 44px;
  }
  .lede {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  /* Two 186px buttons, 24 apart, from the start of the copy column. */
  .choices {
    display: flex;
    gap: 24px;
  }
  .choice {
    width: 186px;
    min-height: 48px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .illustration {
    flex: 1 1 0;
    min-width: 498px;
  }
}

@media (48rem <= width < 64rem) {
  .inner { padding-inline: 32px; gap: 8px; }
  .illustration { min-width: 0; }
  .coverage { padding-block: 28px; }
  .choices { flex-direction: column; gap: 10px; }
  .choice { width: 100%; }
  .shield { max-width: 310px; }
}
.choice { white-space: normal; }
</style>
