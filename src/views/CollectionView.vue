<script setup>
import { computed } from 'vue'
import PageIntro from '../components/PageIntro.vue'
import WatchGrid from '../components/WatchGrid.vue'
import { euro, useCollection } from '../stores/collection'

const collection = useCollection()
const count = computed(() => collection.owned.length)
const brands = computed(() => new Set(collection.owned.map(item => item.brand)).size)
</script>

<template>
  <PageIntro label="Osobný prehľad" title="Moja zbierka">
    <p>Údaje sa ukladajú iba v tomto prehliadači na tomto zariadení.</p>
  </PageIntro>
  <section class="stats" aria-label="Štatistiky zbierky">
    <div>Hodiniek<strong>{{ count }}</strong></div>
    <div>Značiek<strong>{{ brands }}</strong></div>
    <div>Spolu zaplatené<strong>{{ euro.format(collection.total) }}</strong></div>
    <div>Priemerná cena<strong>{{ count ? euro.format(collection.total / count) : '–' }}</strong></div>
  </section>
  <div class="summary">
    <h2>Moje hodinky</h2>
    <RouterLink class="action" to="/katalog">+ Pridať model</RouterLink>
  </div>
  <WatchGrid v-if="count" :watches="collection.owned" />
  <p v-else>V katalógu otvor detail hodiniek, zadaj cenu a dátum nákupu a pridaj ich do zbierky.</p>
  <h2>Obľúbené ({{ collection.liked.length }})</h2>
  <WatchGrid v-if="collection.liked.length" :watches="collection.liked" />
  <p v-else>Srdiečkom pri modeli si ho uložíš medzi obľúbené.</p>
</template>
