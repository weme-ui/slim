<script lang="ts" setup>
import type { IconPickerValue } from '../icon-picker.props'
import { TooltipProvider } from 'reka-ui'
import { ref } from 'vue'
import IconPicker from '../icon-picker.vue'

const icons = [
  'ri:home-4-line',
  'ri:search-line',
  'ri:settings-3-line',
  'ri:user-line',
  'ri:heart-line',
  'ri:star-line',
]
const colors = ['#e5484d', '#3e63dd', '#30a46c', '#f5a524']
const value = ref<IconPickerValue>()
</script>

<template>
  <TooltipProvider>
    <div class="flex items-center">
      <IconPicker v-model="value" :icons="icons" :colors="colors" />
    </div>
  </TooltipProvider>
</template>
