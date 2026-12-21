<script lang="ts" setup>
import * as v from 'valibot'
import Button from '../../button/button.vue'
import FormField from '../../form-field/form-field.vue'
import Form from '../../form/form.vue'
import ColorPicker from '../color-picker.vue'

const schema = v.object({
  color: v.pipe(v.string('请选择颜色'), v.minLength(1, '请选择颜色')),
})

const defaultValues = {
  color: '#f00',
}

function onFormSubmit(values: { color: string }) {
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
    <FormField v-slot="{ field }" name="color" label="Color" required>
      <ColorPicker :model-value="field.state.value" @update:model-value="field.api.handleChange" />
    </FormField>
    <Button type="submit"> Submit </Button>
  </Form>
</template>
