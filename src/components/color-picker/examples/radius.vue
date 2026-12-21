<script lang="ts" setup>
import { ref } from 'vue'
import ColorPicker from '../color-picker.vue'

const color = ref('#f00')
const radii = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ColorPicker v-for="radius in radii" :key="radius" v-model="color" :radius="radius" />
  </div>
</template>
