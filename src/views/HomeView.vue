<script setup>
import PageIntro from '../components/PageIntro.vue'
import WatchArt from '../components/WatchArt.vue'
import WatchGrid from '../components/WatchGrid.vue'
import { watches } from '../data/watches'
</script>

<template>
  <section class="hero">
    <PageIntro label="WatchCollection" title="Svet hodiniek">
      <p>Od ručne naťahovaného Hamiltonu po quartzový Tissot. Porovnaj strojčeky, rozmery a detaily ciferníkov.</p>
      <RouterLink class="button" to="/katalog">Prejsť do katalógu →</RouterLink>
    </PageIntro>
    <RouterLink class="featured" :to="'/katalog/' + watches[0].id">
      <WatchArt :watch="watches[0]" />
      Seiko · Presage Mojito →
    </RouterLink>
  </section>
  <h2>Tri rôzne strojčeky</h2>
  <WatchGrid :watches="watches.slice(0, 3)" />
  <RouterLink class="more" to="/sprievodca">Ako fungujú strojčeky? →</RouterLink>
</template>
