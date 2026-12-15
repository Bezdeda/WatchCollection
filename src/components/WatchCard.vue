<script setup>
import WatchArt from './WatchArt.vue'

defineProps({ watch: Object })
</script>

<template>
  <RouterLink class="model" :to="{ path: '/katalog/' + watch.id, query: $route.query }">
    <div class="picture"><WatchArt :watch="watch" /></div>
    <div class="caption">
      <span class="label">{{ watch.brand }}</span>
      <h3>{{ watch.name }}</h3>
      {{ watch.movement }} · {{ watch.size.toLocaleString('sk-SK') }} mm
      <span class="arrow" aria-hidden="true">→</span>
    </div>
  </RouterLink>
</template>
