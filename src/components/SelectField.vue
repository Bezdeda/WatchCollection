<script setup>
defineProps({ label: String, options: Array, modelValue: String })
defineEmits(['update:modelValue'])
</script>

<template>
  <label>
    {{ label }}
    <select :value="modelValue" @change="$emit('update:modelValue', $event.target.value)">
      <option value="">Všetky</option>
      <option v-for="option in options" :key="option">{{ option }}</option>
    </select>
  </label>
</template>
