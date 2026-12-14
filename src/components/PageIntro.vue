<script setup>
defineProps({
  label: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <div>
    <span class="label">{{ label }}</span>
    <h1>{{ title }}</h1>
    <slot />
  </div>
</template>
