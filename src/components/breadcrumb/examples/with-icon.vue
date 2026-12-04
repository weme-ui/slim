<script lang="ts" setup>
import type { BreadcrumbItem } from '../breadcrumb.props'
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', icon: 'ri:home-4-line', to: '/' },
  { label: 'Docs', icon: 'ri:book-open-line', to: '/docs' },
  { label: 'Breadcrumb', icon: 'ri:share-forward-line' },
] satisfies BreadcrumbItem[]
</script>

<template>
  <div class="flex items-center">
    <Breadcrumb :items="items" />
  </div>
</template>
