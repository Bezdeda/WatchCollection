<script setup>
import { useCollection } from '../stores/collection'

defineProps({ watch: Object })
const collection = useCollection()
</script>

<template>
  <button type="button" class="heart" :aria-label="'Obľúbené – ' + watch.brand + ' ' + watch.name"
    :aria-pressed="collection.favorites.includes(watch.id)" @click="collection.toggleFavorite(watch.id)">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21 3 12C-3 5 7 -1 12 6C17 -1 27 5 21 12Z" stroke="currentColor" stroke-width="1.7" />
    </svg>
  </button>
</template>
