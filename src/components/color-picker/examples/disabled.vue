<script lang="ts" setup>
import { ref } from 'vue'
import ColorPicker from '../color-picker.vue'

const color = ref('#f00')
</script>

<template>
  <div class="flex items-center">
    <ColorPicker v-model="color" disabled />
  </div>
</template>
