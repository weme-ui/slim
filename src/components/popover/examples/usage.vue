<script lang="ts" setup>
import Button from '../../button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center">
    <Popover as-child>
      <Button label="Open" />
      <template #content> Popover content </template>
    </Popover>
  </div>
</template>
