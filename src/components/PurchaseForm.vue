<script setup>
import { computed, ref } from 'vue'
import { euro, useCollection } from '../stores/collection'

const props = defineProps({ watch: Object })
const collection = useCollection()
const purchase = computed(() => collection.purchases[props.watch.id])
const today = new Date().toLocaleDateString('sv-SE')
const price = ref(purchase.value?.price ?? '')
const date = ref(purchase.value?.date ?? today)
const editing = ref(false)

function edit() {
  price.value = purchase.value.price
  date.value = purchase.value.date
  editing.value = true
}

function save() {
  collection.purchases[props.watch.id] = { price: price.value, date: date.value }
  editing.value = false
}

function remove() {
  if (confirm('Odstrániť ' + props.watch.name + ' zo zbierky?')) {
    delete collection.purchases[props.watch.id]
    price.value = ''
    date.value = today
  }
}
</script>

<template>
  <div v-if="purchase && !editing" class="purchase">
    <strong>V zbierke · {{ euro.format(purchase.price) }}</strong>
    <div>Nákup {{ new Date(purchase.date).toLocaleDateString('sk-SK', { timeZone: 'UTC' }) }}</div>
    <RouterLink class="action" to="/zbierka">Moja zbierka →</RouterLink>
    <button @click="edit">Upraviť</button>
    <button class="remove" @click="remove">Odstrániť</button>
  </div>
  <form v-else class="purchase" @submit.prevent="save">
    <div class="fields">
      <label>Nákupná cena (€)
        <input v-model.number="price" type="number" step="0.01" min="0" max="99999999" required placeholder="0,00">
      </label>
      <label>Dátum nákupu
        <input v-model="date" type="date" min="1800-01-01" :max="today" required>
      </label>
    </div>
    <button class="action">{{ purchase ? 'Uložiť zmeny' : 'Pridať do zbierky' }}</button>
    <button v-if="purchase" type="button" @click="editing = false">Zrušiť</button>
  </form>
</template>
