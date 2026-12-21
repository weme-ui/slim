<script lang="ts" setup>
import * as v from 'valibot'
import Button from '../../button/button.vue'
import FormField from '../../form-field/form-field.vue'
import Form from '../../form/form.vue'
import ColorSwatchPicker from '../color-swatch-picker.vue'

const colors = ['#e5484d', '#3e63dd', '#30a46c', '#f5a524']

const schema = v.object({
  color: v.pipe(v.string(), v.minLength(1, '请选择颜色')),
})

const defaultValues = {
  color: '#3e63dd',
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
    <FormField v-slot="{ field }" name="color" label="Color" :native-label="false" required>
      <ColorSwatchPicker
        :model-value="field.state.value"
        :colors="colors"
        @update:model-value="field.api.handleChange"
      />
    </FormField>
    <Button type="submit"> Submit </Button>
  </Form>
</template>
