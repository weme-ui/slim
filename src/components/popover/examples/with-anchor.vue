<script lang="ts" setup>
import { ref } from 'vue'
import Button from '../../button/button.vue'
import Popover from '../popover.vue'

const open = ref(false)
</script>

<template>
  <div class="flex items-center">
    <Popover v-model:open="open">
      <template #anchor>
        <div class="size-40 flex items-center justify-center b b-default rounded-md">
          <Button
            label="Open"
            @click="
              () => {
                open = !open
              }
            "
          />
        </div>
      </template>
      <template #content> Anchored content </template>
    </Popover>
  </div>
</template>
