<script lang="ts" setup>
import Button from '../../button/button.vue'
import Popover from '../popover.vue'
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <Popover size="sm" as-child>
      <Button label="Small" />
      <template #content> Small </template>
    </Popover>
    <Popover size="md" as-child>
      <Button label="Medium" />
      <template #content> Medium </template>
    </Popover>
    <Popover size="lg" as-child>
      <Button label="Large" />
      <template #content> Large </template>
    </Popover>
  </div>
</template>
