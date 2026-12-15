import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { watches } from '../data/watches'

export const euro = new Intl.NumberFormat('sk-SK', { style: 'currency', currency: 'EUR' })

export const useCollection = defineStore('collection', () => {
  const purchases = ref({})
  const favorites = ref([])
  const warning = ref('')

  try {
    const saved = JSON.parse(localStorage.getItem('watchCollection')) || {}
    for (const { id } of watches) {
      const item = saved.purchases?.[id]
      if (item && Number.isFinite(item.price) && item.price >= 0 && typeof item.date === 'string') {
        purchases.value[id] = item
      }
      if (Array.isArray(saved.favorites) && saved.favorites.includes(id)) favorites.value.push(id)
    }
  } catch {
    warning.value = 'Uložené údaje sa nepodarilo načítať.'
  }

  watch([purchases, favorites], () => {
    try {
      localStorage.setItem('watchCollection', JSON.stringify({
        purchases: purchases.value,
        favorites: favorites.value
      }))
      warning.value = ''
    } catch {
      warning.value = 'Prehliadač neuložil zmeny. Po obnovení stránky sa môžu stratiť.'
    }
  }, { deep: true })

  const owned = computed(() => watches.filter(item => purchases.value[item.id]))
  const liked = computed(() => watches.filter(item => favorites.value.includes(item.id)))
  const total = computed(() => owned.value.reduce((sum, item) => {
    return sum + Math.round(purchases.value[item.id].price * 100)
  }, 0) / 100)

  function toggleFavorite(id) {
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter(value => value !== id)
    } else {
      favorites.value.push(id)
    }
  }

  return { purchases, favorites, owned, liked, total, toggleFavorite, warning }
})
