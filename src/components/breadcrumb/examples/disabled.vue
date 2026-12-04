<script lang="ts" setup>
import type { BreadcrumbItem } from '../breadcrumb.props'
import Breadcrumb from '../breadcrumb.vue'

const items = [
  { label: 'Home', to: '/' },
  { label: 'Archive', to: '/archive', disabled: true },
  { label: 'Breadcrumb' },
] satisfies BreadcrumbItem[]
</script>

<template>
  <div class="flex items-center">
    <Breadcrumb :items="items" />
  </div>
</template>
