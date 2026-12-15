<script setup>
import { computed } from 'vue'
import WatchArt from './WatchArt.vue'
import FavoriteButton from './FavoriteButton.vue'
import { euro, useCollection } from '../stores/collection'

const props = defineProps({ watch: Object })
const collection = useCollection()
const purchase = computed(() => collection.purchases[props.watch.id])
</script>

<template>
  <div class="model">
    <RouterLink :to="{ path: '/katalog/' + watch.id, query: $route.query }">
      <div class="picture"><WatchArt :watch="watch" /></div>
      <div class="caption">
        <span class="label">{{ watch.brand }}</span>
        <h3>{{ watch.name }}</h3>
        {{ watch.movement }} · {{ watch.size.toLocaleString('sk-SK') }} mm
        <span class="arrow" aria-hidden="true">→</span>
        <div v-if="purchase" class="owned">V zbierke · {{ euro.format(purchase.price) }}</div>
      </div>
    </RouterLink>
    <FavoriteButton :watch="watch" />
  </div>
</template>
