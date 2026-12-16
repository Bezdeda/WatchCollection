<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageIntro from '../components/PageIntro.vue'
import SelectField from '../components/SelectField.vue'
import WatchGrid from '../components/WatchGrid.vue'
import { watches } from '../data/watches'

const route = useRoute()
const router = useRouter()
const brands = [...new Set(watches.map(item => item.brand))].sort()
const movements = [...new Set(watches.map(item => item.movement))]

function filterValue(key, options) {
  return computed({
    get() {
      const value = route.query[key]
      if (typeof value !== 'string') return ''
      if (options && !options.includes(value)) return ''
      return value
    },
    set(value) {
      router.replace({ query: { ...route.query, [key]: value || undefined } })
    }
  })
}

const search = filterValue('q')
const brand = filterValue('brand', brands)
const movement = filterValue('movement', movements)
const sort = filterValue('sort', ['name', 'small', 'large'])

const results = computed(() => {
  const term = search.value.trim().toLowerCase()
  const list = watches.filter(item => {
    const text = [item.brand, item.name, item.ref].join(' ').toLowerCase()
    return text.includes(term) && (!brand.value || item.brand === brand.value)
      && (!movement.value || item.movement === movement.value)
  })
  if (sort.value === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'sk'))
  if (sort.value === 'small') list.sort((a, b) => a.size - b.size)
  if (sort.value === 'large') list.sort((a, b) => b.size - a.size)
  return list
})

function reset() {
  router.replace({ query: {} })
}
</script>

<template>
  <PageIntro label="WatchCollection" title="Katalóg hodiniek" />
  <div class="filters">
    <label>Vyhľadávanie
      <input v-model="search" type="search" placeholder="Značka, model alebo referencia">
    </label>
    <SelectField v-model="brand" label="Značka" :options="brands" />
    <SelectField v-model="movement" label="Strojček" :options="movements" />
    <label>Zoradiť podľa
      <select v-model="sort">
        <option value="">Odporúčané</option>
        <option value="name">Názov A – Z</option>
        <option value="small">Od najmenších</option>
        <option value="large">Od najväčších</option>
      </select>
    </label>
  </div>
  <div class="summary">
    <span aria-live="polite">Počet modelov {{ results.length }} z {{ watches.length }}</span>
    <button type="button" @click="reset">Zrušiť filtre</button>
  </div>
  <WatchGrid v-if="results.length" :watches="results" />
  <p v-else>Žiadny model nevyhovuje výberu. Zmeň hľadaný výraz alebo zruš filtre.</p>
</template>
