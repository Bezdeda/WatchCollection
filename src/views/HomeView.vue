<script setup>
import PageIntro from '../components/PageIntro.vue'
</script>

<template>
  <section class="hero">
    <PageIntro label="WatchCollection" title="Svet hodiniek">
      <p>Ako rozoznáš automatické hodinky od quartzových? Spoznaj tri typy strojčekov a zisti, ktorý ti vyhovuje.</p>
      <RouterLink class="button" to="/sprievodca">Spoznať strojčeky ↗</RouterLink>
    </PageIntro>
    <svg viewBox="-160 -160 320 320" aria-hidden="true">
      <circle v-for="r in [126, 144, 148]" :key="r" :r="r" fill="none" stroke="currentColor"/>
      <g v-for="n in 60" :key="n" :transform="'rotate(' + n * 6 + ')'">
        <path v-if="n % 5" d="M0 -139v6" stroke="currentColor"/>
        <path v-else d="M0 -139v24" stroke="currentColor" stroke-width="4"/>
      </g>
      <text y="-55" text-anchor="middle" fill="currentColor" font-family="Georgia">WC</text>
      <path d="M-65 -38L0 0 94 -54" stroke="ivory" stroke-width="6" fill="none"/>
      <path d="M-10 -25L43 110" stroke="currentColor" stroke-width="2"/>
      <circle r="6" fill="currentColor"/>
    </svg>
  </section>
</template>
