<script lang="ts" setup>
import type { BreadcrumbItem } from '../breadcrumb.props'
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', to: '/' },
  { label: 'Docs', to: '/docs' },
  { label: 'Breadcrumb' },
] satisfies BreadcrumbItem[]
</script>

<template>
  <div class="flex items-center">
    <Breadcrumb :items="items" separator-icon="ri:arrow-right-s-line" />
  </div>
</template>
