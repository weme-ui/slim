<script lang="ts" setup>
import { ref } from 'vue'
import ColorSwatchPicker from '../color-swatch-picker.vue'

const accentColors = ['default', '#e5484d', '#3e63dd']
const neutralColors = ['default', '#8d8d8d', '#646464']

const accent = ref('default')
const neutral = ref('default')
</script>

<template>
  <div class="flex flex-col gap-6 items-start">
    <ColorSwatchPicker v-model="accent" type="accent" :colors="accentColors" />
    <ColorSwatchPicker v-model="neutral" type="neutral" :colors="neutralColors" />
  </div>
</template>
