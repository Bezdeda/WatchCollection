<script setup>
import FavoriteButton from '../components/FavoriteButton.vue'
import PurchaseForm from '../components/PurchaseForm.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageIntro from '../components/PageIntro.vue'
import WatchArt from '../components/WatchArt.vue'
import { watches } from '../data/watches'

const route = useRoute()
const watch = computed(() => watches.find(item => item.id === route.params.id))
</script>

<template>
  <RouterLink :to="{ path: '/katalog', query: route.query }">← Späť do katalógu</RouterLink>
  <section v-if="watch" :key="watch.id" class="detail">
    <div class="picture"><WatchArt :watch="watch" /><FavoriteButton :watch="watch" /></div>
    <PageIntro :label="watch.brand" :title="watch.name">
      <p>{{ watch.description }}</p>
      <dl>
        <dt>Referencia</dt><dd>{{ watch.ref }}</dd>
        <dt>Strojček</dt><dd>{{ watch.movement }}</dd>
        <dt>Priemer puzdra</dt><dd>{{ watch.size.toLocaleString('sk-SK') }} mm</dd>
      </dl>
      <PurchaseForm :watch="watch" />
      <a class="more" :href="watch.url" target="_blank" rel="noopener">Model na stránke výrobcu →</a>
      <p><small>Ilustrácia je štylizovaná. Detaily sa môžu líšiť od originálu.</small></p>
    </PageIntro>
  </section>
  <h1 v-else>Model sa nenašiel</h1>
</template>
