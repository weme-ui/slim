<script lang="ts" setup>
import { ref } from 'vue'
import ColorSwatchPicker from '../color-swatch-picker.vue'

const colors = ['#e5484d', '#3e63dd', '#30a46c', '#f5a524']

const sm = ref('#3e63dd')
const md = ref('#3e63dd')
const lg = ref('#3e63dd')
</script>

<template>
  <div class="flex flex-col gap-6 items-start">
    <ColorSwatchPicker v-model="sm" size="sm" :colors="colors" />
    <ColorSwatchPicker v-model="md" size="md" :colors="colors" />
    <ColorSwatchPicker v-model="lg" size="lg" :colors="colors" />
  </div>
</template>
