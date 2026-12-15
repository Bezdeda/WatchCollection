<script setup>
import WatchCard from './WatchCard.vue'

defineProps({ watches: Array })
</script>

<template>
  <div class="cards">
    <WatchCard v-for="watch in watches" :key="watch.id" :watch="watch" />
  </div>
</template>
