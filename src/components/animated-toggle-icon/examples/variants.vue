<script lang="ts" setup>
import { ref } from 'vue'
import AnimatedToggleIcon from '../animated-toggle-icon.vue'

const like = ref(false)
const backward = ref(false)
const forward = ref(false)
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <button @click="like = !like">
      <AnimatedToggleIcon
        icon="mingcute:heart-line"
        active-icon="mingcute:heart-fill"
        :active="like"
      />
    </button>

    <button @click="backward = !backward">
      <AnimatedToggleIcon icon="mingcute:left-line" variant="backward" :active="backward" />
    </button>

    <button @click="forward = !forward">
      <AnimatedToggleIcon icon="mingcute:right-line" variant="forward" :active="forward" />
    </button>
  </div>
</template>
