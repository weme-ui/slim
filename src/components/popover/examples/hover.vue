<script lang="ts" setup>
import Button from '../../button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex items-center">
    <Popover mode="hover" as-child>
      <Button label="Hover" />
      <template #content> Hover content </template>
    </Popover>
  </div>
</template>
