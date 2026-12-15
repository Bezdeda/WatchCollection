<script setup>
import { useCollection } from './stores/collection'
const collection = useCollection()
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <AppHeader />
  <main>
    <p v-if="collection.warning" role="alert">{{ collection.warning }}</p>
    <RouterView />
  </main>
  <footer>WatchCollection · Katalóg hodiniek a vlastná zbierka</footer>
</template>
