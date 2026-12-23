<script lang="ts" setup>
import type { IconPickerValue } from '../icon-picker.props'
import { ref } from 'vue'
import IconPicker from '../icon-picker.vue'

const icons = ['ri:home-4-line', 'ri:search-line', 'ri:settings-3-line', 'ri:user-line']
const value = ref<IconPickerValue>()
</script>

<template>
  <div class="flex items-center">
    <IconPicker v-model="value" :icons="icons"> Pick icon </IconPicker>
  </div>
</template>
