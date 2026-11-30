<script lang="ts" setup>
import { Icon as IconifyIcon } from '@iconify/vue'
import { cn } from '~/utils/styles'

defineProps<{
  name: string
  class?: any
}>()
</script>

<template>
  <IconifyIcon
    :icon="name"
    :class="cn('outline-none shrink-0 pointer-events-none', $props.class)"
  />
</template>
