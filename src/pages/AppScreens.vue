<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Building2, CalendarHeart, Check, ChevronLeft, FileCheck, HandHeart, Heart, House, IdCard, LockKeyhole, Mail, Ribbon, ShieldCheck, Users } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { KH_PHOTOS as photos } from '@/data/khPhotos'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import gaza from '@/assets/app/gaza-fund.jpg'

const route = useRoute()
const router = useRouter()
const { website, switchLocale } = useDoor()
const { l, t } = useLocalized()
const screen = computed(() => String(route.meta.screen))
const url = (path = '') => website(path ? 'app/' + path : 'app')
const tabs = computed(() => [
  ['', House, l('الرئيسية','Home')],
  ['campaigns', Ribbon, l('الحملات','Campaigns')],
  ['donations', HandHeart, l('تبرّعاتي','My gifts')],
  ['profile', IdCard, l('حسابي','Account')],
] as const)
const campaigns = computed(() => [
  { id:'school', title:l('العودة إلى المدرسة','Back to school'), note:l('توفير مستلزمات الدراسة','School supplies'), image:photos.school },
  { id:'funds', title:l('صناديق الخير','Charity funds'), note:l('المساهمة في العلاج','Help fund treatment'), image:photos.giving },
  { id:'gaza', title:l('صندوق غزة','Gaza Fund'), note:l('مساندة المرضى','Patient support'), image:gaza },
])
const amounts = [10,25,50,75,100]
const amount = ref(50)
const monthly = ref(false)
const selected = ref('school')
// The Figma preview has its own sample receipt. Never create a payment or modify the signed-in web account.
const demo = ref(sessionStorage.getItem('kh-app-demo') === 'yes')
function login(active: boolean, next = active ? '' : 'login') {
  demo.value = active
  sessionStorage.setItem('kh-app-demo', active ? 'yes' : 'no')
  router.push(url(next))
}
function loadGift() {
  const draft = screen.value === 'gift'
  const key = draft ? route.query.fund : sessionStorage.getItem('kh-gift-fund')
  selected.value = campaigns.value.find(c => c.id === key)?.id ?? 'school'
  const saved = Number(sessionStorage.getItem('kh-gift-amount'))
  amount.value = !draft && amounts.includes(saved) ? saved : 50
  monthly.value = draft ? route.query.freq === 'monthly' : sessionStorage.getItem('kh-gift-repeat') === 'yes'
}
watch([screen, () => route.query.fund, () => route.query.freq], loadGift, { immediate:true })
function confirmGift() {
  sessionStorage.setItem('kh-gift-fund',selected.value)
  sessionStorage.setItem('kh-gift-amount',String(amount.value))
  sessionStorage.setItem('kh-gift-repeat',monthly.value ? 'yes' : 'no')
  router.push(url('success'))
}
const campaign = computed(() => campaigns.value.find(c => c.id === selected.value)!)
const money = computed(() => l(amount.value+' د.أ',amount.value+' JOD'))
const repeat = computed(() => monthly.value ? l('شهريًا','Monthly') : l('لمرة واحدة','One time'))
const titles = computed<Record<string,string>>(() => ({
  start:l('عطاؤك يصنع الفرق','Your gift makes a difference'), intro:l('كن جزءًا من رحلة العلاج','Be part of the treatment journey'),
  login:l('أهلًا بعودتك','Welcome back'), home:l('أهلًا بك','Welcome'), campaigns:l('حملات التبرّع','Donation campaigns'),
  gift:l('تفاصيل التبرّع','Donation details'), success:l('شكرًا لعطائك','Thank you for giving'),
  care:l('خدمات تأمين رعاية','Care insurance services'), donations:l('تبرّعاتي','My donations'), profile:l('حسابي','My account')
}))
useTitle(() => titles.value[screen.value])
type Row = [Component | string, string, string, string?]
const rows = computed<Record<string,Row[]>>(() => ({
  intro:[[HandHeart,l('تبرّع بالطريقة التي تناسبك','Give your way'),l('لمرّة واحدة أو شهريًا','Once or monthly'),'gift'],[ShieldCheck,l('تعرّف على تأمين رعاية','Explore Care insurance'),'','care']],
  login:[[Mail,l('البريد الإلكتروني','Email'),'noor@example.com'],[LockKeyhole,l('نوع الدخول','Sign-in type'),l('حساب تجريبي دون كلمة مرور','Password-free demo account')]],
  home:[[photos.giving,campaigns.value[1].title,l('دعم تكاليف العلاج','Support treatment costs'),'gift?fund=funds'],[ShieldCheck,l('تأمين رعاية','Care insurance'),l('الاشتراكات والتجديد','Enrolment and renewal'),'care']],
  campaigns:[...campaigns.value.map(c => [c.image,c.title,c.note,'gift?fund='+c.id] as Row),[CalendarHeart,l('تفضّل التبرّع الشهري؟','Prefer monthly giving?'),l('اختر شهريًا في الخطوة التالية','Choose monthly in the next step'),'gift?freq=monthly']],
  care:[[Users,l('الأفراد والعائلات','Individuals and families'),l('تغطية فردية أو عائلية','Individual or family cover'),'cci'],[Building2,l('الشركات','Companies'),l('تغطية جماعية للموظفين','Group cover for employees'),'mailto:cancercare@khcf.jo'],[Mail,l('فتح البريد للاستفسار','Email us'),'cancercare@khcf.jo','mailto:cancercare@khcf.jo']],
  donations:[[FileCheck,l('رقم العملية','Transaction number'),'DEMO-2048','success']],
  profile:[[IdCard,l('نور أحمد','Noor Ahmad'),'noor@example.com','account'],[HandHeart,titles.value.donations,l('المساهمات والإيصالات','Gifts and receipts'),'donations'],[ShieldCheck,l('تأمين رعاية','Care insurance'),l('التغطية والتجديد','Cover and renewal'),'care'],[Ribbon,titles.value.campaigns,'','campaigns']],
}))
const hero = computed<Record<string,string>>(() => ({start:photos.giving,intro:photos.school,login:photos.campus,success:photos.giving,care:photos.health}))
const notes = computed<Record<string,string>>(() => ({
  start:l('دعم المرضى يبدأ بخطوة منك.','Supporting patients starts with you.'),
  intro:l('اختر حملة، حدّد تبرّعك، وتابع مساهماتك في مكان واحد.','Pick a campaign, choose an amount and track your gifts in one place.'),
  login:l('عاين تجربتك بحساب تجريبي، أو تابع كزائر لاستكشاف الحملات.','Try a demo account or explore campaigns as a guest.'),
  campaigns:l('اختر الحملة التي تود دعمها.','Choose a campaign to support.'),
  care:l('اختر نوع التغطية، ثم اضغط على البريد للاستفسار.','Choose your cover, then tap the email address to enquire.'),
  donations:l('آخر مساهمة في العرض التجريبي','Latest contribution in the demo'),
}))
</script>
<template>
  <div class="kh mobile-demo" :class="screen">
    <header>
      <RouterLink :to="url('start')"><img :src="logo" :alt="t('brand.pair')" /></RouterLink>
      <RouterLink v-if="['intro','login'].includes(screen)" :to="url()">{{ l('تخطّي','Skip') }}</RouterLink>
      <RouterLink v-else-if="screen==='home'" class="circle" :to="url('profile')" :aria-label="titles.profile"><IdCard /></RouterLink>
      <RouterLink v-else-if="screen!=='start'" class="circle" :to="url(screen==='gift'?'campaigns':screen==='success'?'donations':'')" :aria-label="l('العودة','Back')"><ChevronLeft /></RouterLink>
      <RouterLink class="circle language" :to="switchLocale" :aria-label="t('lang.label')">
        {{ t('lang.short') }}
      </RouterLink>
    </header>
    <section>
      <img v-if="hero[screen]" class="hero" :src="hero[screen]" alt="" />
      <strong v-if="screen==='intro'">{{ l('مؤسسة الحسين للسرطان','King Hussein Cancer Foundation') }}</strong>
      <span v-if="screen==='success'" class="circle"><Check /></span>
      <h1>{{ titles[screen] }}</h1>
      <p v-if="notes[screen]">{{ notes[screen] }}</p>
      <RouterLink v-if="screen==='start'" class="action" :to="url('intro')">{{ l('ابدأ','Start') }}</RouterLink>
      <template v-if="screen==='home'">
        <article>
          <img :src="photos.school" alt="" />
          <h2>{{ l('حملة العودة إلى المدرسة','Back to school campaign') }}</h2>
          <RouterLink class="action gold" :to="url('gift')">{{ l('تبرّع الآن','Give now') }} <Heart :size="20" /></RouterLink>
        </article>
        <div class="line"><h2>{{ titles.campaigns }}</h2><RouterLink :to="url('campaigns')">{{ l('عرض الكل','View all') }}</RouterLink></div>
      </template>
      <template v-if="screen==='gift'">
        <strong>{{ campaign.title }}</strong>
        <h3>{{ l('التكرار','Frequency') }}</h3>
        <div class="pick"><button v-for="m in [false,true]" :key="String(m)" :aria-pressed="monthly===m" @click="monthly=m">{{ m?l('شهريًا','Monthly'):l('لمرّة واحدة','Once') }}</button></div>
        <h3>{{ l('المبلغ بالدينار الأردني','Amount in Jordanian dinars') }}</h3>
        <div class="pick"><button v-for="a in amounts" :key="a" :aria-pressed="a===amount" @click="amount=a">{{ a }}</button></div>
        <article>
          <div class="line">{{ l('نوع التبرّع','Donation type') }}<strong>{{ repeat }}</strong></div>
          <div class="line">{{ l('الإجمالي','Total') }}<strong>{{ money }}</strong></div>
        </article>
        <p>{{ l('هذه محاكاة فقط. لن يتم خصم أي مبلغ أو حفظ بيانات بطاقة.','Simulation only. No money will be taken or card details saved.') }}</p>
        <button class="action gold" @click="confirmGift">{{ l('تأكيد التبرّع التجريبي','Confirm demo donation') }} <Heart :size="20" /></button>
        <RouterLink :to="url('campaigns')">{{ l('تغيير الحملة','Change campaign') }}</RouterLink>
      </template>
      <template v-if="screen==='success'">
        <div class="line summary">{{ l('الحملة','Campaign') }}<strong>{{ campaign.title }}</strong></div>
        <div class="line summary">{{ l('التكرار','Frequency') }}<strong>{{ repeat }}</strong></div>
        <div class="line summary">{{ l('المبلغ','Amount') }}<strong>{{ money }}</strong></div>
        <p>{{ l('إيصال تجريبي  •  ','Demo receipt  •  ') }}<bdi>DEMO-2048</bdi></p>
      </template>
      <article v-if="screen==='donations'">
        <strong>{{ money }}</strong><h2>{{ campaign.title }}</h2><p>{{ repeat }}</p>
        <RouterLink :to="url('success')">{{ l('عرض الإيصال','View receipt') }}</RouterLink>
      </article>
      <template v-for="([icon,title,note,target],i) in rows[screen]" :key="title">
        <strong v-if="screen==='profile' && i===1">{{ l('حساب تجريبي','Demo account') }}</strong>
        <component :is="target?'a':'div'" class="item" :href="target ? target.startsWith('mailto:') ? target : router.resolve(url(target)).href : undefined">
          <img v-if="typeof icon==='string'" :src="icon" alt="" /><span v-else class="circle"><component :is="icon" /></span>
          <span><b>{{ title }}</b><small v-if="note" dir="auto">{{ note }}</small></span>
          <ChevronLeft v-if="target && screen!=='care'" class="arrow" :size="18"/>
        </component>
      </template>
      <RouterLink v-if="screen==='intro'" class="action" :to="url('login')">{{ l('متابعة','Continue') }}</RouterLink>
      <template v-if="screen==='login'"><button class="action" @click="login(true)">{{ l('تسجيل الدخول التجريبي','Demo sign-in') }}</button><button class="guest" @click="login(false, '')">{{ l('المتابعة كزائر','Continue as guest') }}</button></template>
      <RouterLink v-if="['success','campaigns'].includes(screen)" class="action" :to="url('donations')">{{ screen==='success'?l('عرض تبرّعاتي','View my donations'):titles.donations }}</RouterLink>
      <RouterLink v-if="screen==='donations'" class="action gold" :to="url('campaigns')">{{ l('دعم حملة أخرى','Support another campaign') }} <Heart :size="20"/></RouterLink>
      <button v-if="screen==='profile'" class="action" @click="demo ? login(false) : router.push(url('login'))">{{ demo?l('تسجيل الخروج','Sign out'):l('تسجيل الدخول التجريبي','Demo sign-in') }}</button>
    </section>
    <nav v-if="['home','campaigns','care','profile','donations'].includes(screen)">
      <RouterLink v-for="[path,icon,label] in tabs" :key="path" :to="url(path)"><component :is="icon"/>{{ label }}</RouterLink>
    </nav>
  </div>
</template>
<style scoped>
.mobile-demo {max-width:480px;margin:auto;background:white;--blue:#075dbb;--fog:#f0f7ff;--line:1px solid #cfddeb}
.mobile-demo {display:flex;flex-direction:column;min-height:max(844px,100dvh);font-size:16px;line-height:1.6}
header,.line,.item,.action,.circle {display:flex;align-items:center}
header,.line {justify-content:space-between}
header {height:80px;padding:0 20px;gap:10px}
header a:first-child {min-width:0;margin-inline-end:auto}
.language {font-size:15px;border:var(--line)}
header img {width:174px}
section {padding:8px 20px 24px;display:flex;flex-direction:column;gap:14px}
h1 {font-size:26px;font-weight:800}
h2 {font-size:20px;font-weight:800}
h3,b,button,strong,a {font-weight:700}
a,strong,.circle {color:var(--blue)}
p {color:#374762}
.circle {width:44px;height:44px;justify-content:center;background:var(--fog);border-radius:50%;flex:none}
.hero,article img {width:100%;height:186px;object-fit:cover;border-radius:16px}
.start {background:#e0efff;text-align:center}
.start header {height:128px;padding-top:30px}
.start header img {width:min(276px,100%)}
.start .hero {height:auto;aspect-ratio:350/354}
.start h1 {font-size:32px;margin-top:14px}
.start p {font-size:20px;margin-bottom:12px}
.intro section {padding-top:0;text-align:center}
.intro .hero {height:286px}
.login section,.intro section {padding-top:0;gap:12px}
.guest {color:var(--blue);text-align:start}
.campaigns .item img {width:84px;height:72px}
.campaigns .item:has(img) {padding:12px}
.start p {margin-top:8px}
.action {width:100%;min-height:56px;padding:8px;justify-content:center;gap:10px;border-radius:10px;background:var(--blue);color:white;font-size:21px}
.gold {background:#e8bd48;color:#101e38}
.item {gap:10px;min-height:78px;border:var(--line);border-radius:16px;padding:12px 14px;color:#101e38;text-align:start}
.item img {width:72px;height:72px;border-radius:14px;object-fit:cover}
.item .circle {width:48px;height:48px;background:#e0efff}
.item small {display:block;color:#526480;font-weight:400;font-size:14px;margin-top:4px;text-align:match-parent}
.arrow {margin-inline-start:auto;color:var(--blue)}
:dir(ltr) .arrow {transform:scaleX(-1)}
article,.summary {display:grid;gap:12px;background:var(--fog);padding:18px;border-radius:16px}
.home article {padding:12px;gap:8px}
.home article img {height:auto;min-height:132px;aspect-ratio:12/5;object-position:center top}
.home .line {margin-top:4px}
.pick {display:flex;gap:10px}
.pick button {flex:1;border:var(--line);border-radius:10px;min-height:48px}
.pick [aria-pressed=true] {background:#e0efff}
.gift article {padding:14px 18px;gap:6px}
article strong {font-size:20px}
.summary {display:flex;border-radius:10px;padding:10px 14px}
.success h1 {text-align:center}
.success section .circle {margin:auto;background:#e0f7ef;width:48px;height:48px}
.donations article strong {font-size:30px}
nav {position:sticky;bottom:0;margin-top:auto;background:white;display:grid;grid-template-columns:repeat(4,1fr);padding:14px 10px;border:var(--line);gap:4px}
nav a {display:grid;justify-items:center;align-content:center;gap:4px;font-size:14px;min-height:64px;color:#526480;border-radius:12px;text-align:center}
nav svg {color:var(--blue)}
nav a[aria-current] {background:#e0efff;color:var(--blue)}
@media(max-height:820px){.mobile-demo{min-height:100dvh}}
</style>
