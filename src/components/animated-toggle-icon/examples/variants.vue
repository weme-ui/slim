<script lang="ts" setup>
import { ref } from 'vue'
import AnimatedToggleIcon from '../animated-toggle-icon.vue'

const variants = ['scale', 'forward', 'backward'] as const
const active = ref(false)
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <button
      v-for="variant in variants"
      :key="variant"
      type="button"
      class="inline-flex items-center"
      :aria-label="variant"
      @click="active = !active"
    >
      <AnimatedToggleIcon
        :variant="variant"
        icon="ri:heart-line"
        active-icon="ri:heart-fill"
        :active="active"
        class="text-lg"
      />
    </button>
  </div>
</template>
