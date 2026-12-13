<script setup lang="ts">
import HomeHero from '@/components/home/HomeHero.vue'
import HomePaths from '@/components/home/HomePaths.vue'
import HomeFinder from '@/components/home/HomeFinder.vue'
import HomeServices from '@/components/home/HomeServices.vue'
import HomeJourney from '@/components/home/HomeJourney.vue'
import HomeAbout from '@/components/home/HomeAbout.vue'
import HomeAwards from '@/components/home/HomeAwards.vue'
import HomeImpact from '@/components/home/HomeImpact.vue'
import HomeStories from '@/components/home/HomeStories.vue'
import HomeDonation from '@/components/home/HomeDonation.vue'
import HomeCampaigns from '@/components/home/HomeCampaigns.vue'
import HomeInsurance from '@/components/home/HomeInsurance.vue'
import HomePrevention from '@/components/home/HomePrevention.vue'
import HomeResearch from '@/components/home/HomeResearch.vue'
import HomeSiwar from '@/components/home/HomeSiwar.vue'
import HomeNews from '@/components/home/HomeNews.vue'
import HomeApp from '@/components/home/HomeApp.vue'

/** The joint KHCF + KHCC home, built from the Figma frame "01 · Homepage / KHCF + KHCC". */
</script>

<template>
  <div class="kh home">
    <HomeHero />
    <HomePaths />
    <HomeFinder />
    <HomeServices />
    <HomeJourney />
    <HomeAbout />
    <HomeAwards />
    <HomeImpact />
    <HomeStories />
    <HomeDonation />
    <HomeCampaigns />
    <HomeInsurance />
    <HomePrevention />
    <HomeResearch />
    <HomeSiwar />
    <HomeNews />
    <HomeApp />
  </div>
</template>

<style scoped>
.home {
  background: #fff;
}
</style>
