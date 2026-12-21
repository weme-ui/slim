<script lang="ts" setup>
import { ref } from 'vue'
import ColorSwatchPicker from '../color-swatch-picker.vue'

const colors = ['#e5484d', '#3e63dd', '#30a46c', '#f5a524']

const horizontal = ref('#3e63dd')
const vertical = ref('#3e63dd')
</script>

<template>
  <div class="flex flex-wrap gap-6 items-start">
    <ColorSwatchPicker v-model="horizontal" orientation="horizontal" :colors="colors" />
    <ColorSwatchPicker v-model="vertical" orientation="vertical" :colors="colors" />
  </div>
</template>
