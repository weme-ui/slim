<script lang="ts" setup>
import type { IconPickerValue } from '../icon-picker.props'
import * as v from 'valibot'
import Button from '../../button/button.vue'
import FormField from '../../form-field/form-field.vue'
import Form from '../../form/form.vue'
import IconPicker from '../icon-picker.vue'

const icons = [
  'ri:home-4-line',
  'ri:search-line',
  'ri:settings-3-line',
  'ri:user-line',
  'ri:heart-line',
  'ri:star-line',
  'ri:mail-line',
  'ri:image-line',
]

const schema = v.object({
  icon: v.object({
    icon: v.pipe(v.string('请选择图标'), v.minLength(1, '请选择图标')),
    color: v.optional(v.string()),
  }),
})

const defaultValues = {
  icon: { icon: '' } satisfies IconPickerValue,
}

function onFormSubmit(values: { icon: IconPickerValue }) {
  // eslint-disable-next-line no-alert
  alert(JSON.stringify(values))
}
</script>

<template>
  <Form
    class="max-w-sm w-full"
    :default-values="defaultValues"
    :schema="schema"
    @form-submit="onFormSubmit"
  >
    <FormField v-slot="{ field }" name="icon" label="Icon" :native-label="false" required>
      <IconPicker
        :model-value="field.state.value"
        :icons="icons"
        @update:model-value="field.api.handleChange"
      />
    </FormField>
    <Button type="submit"> Submit </Button>
  </Form>
</template>
