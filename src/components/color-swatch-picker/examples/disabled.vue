<script lang="ts" setup>
import { ref } from 'vue'
import ColorSwatchPicker from '../color-swatch-picker.vue'

const colors = ['#e5484d', '#3e63dd', '#30a46c', '#f5a524']
const color = ref('#3e63dd')
</script>

<template>
  <div class="flex items-center">
    <ColorSwatchPicker v-model="color" disabled :colors="colors" />
  </div>
</template>
