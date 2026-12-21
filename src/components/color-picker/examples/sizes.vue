<script lang="ts" setup>
import { ref } from 'vue'
import ColorPicker from '../color-picker.vue'

const color = ref('#f00')
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <ColorPicker v-model="color" size="sm" />
    <ColorPicker v-model="color" size="md" />
    <ColorPicker v-model="color" size="lg" />
  </div>
</template>
