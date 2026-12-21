import type { VueWrapper } from '@vue/test-utils'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick, ref } from 'vue'
import FormField from '../form-field/form-field.vue'
import Form from '../form/form.vue'
import { useColorPickerStyle } from './color-picker.style'
import ColorPicker from './color-picker.vue'

let wrapper: VueWrapper | undefined

function mountColorPicker(inputProps: Record<string, unknown> = {}) {
  const model = ref((inputProps.modelValue as string | undefined) ?? '#ff0000')

  const Root = defineComponent({
    setup() {
      return () =>
        h(
          Form,
          {
            defaultValues: { color: model.value },
          },
          () =>
            h(
              FormField,
              { name: 'color', label: 'Color' },
              {
                default: () =>
                  // ColorPicker emits are not fully inferred under `h()`.
                  h(ColorPicker as any, {
                    modelValue: model.value,
                    ...inputProps,
                    'onUpdate:modelValue': (value: string) => {
                      model.value = value
                    },
                  }),
              },
            ),
        )
    },
  })

  wrapper = mount(Root, { attachTo: document.body })
  return { wrapper, model }
}

function pickerContent() {
  return document.body.querySelector('[data-slot="color-picker"]')
}

async function openPicker(root: VueWrapper) {
  await root.get('.flex.items-center.gap-2').trigger('click')
  await nextTick()
  await flushPromises()
  await expect.poll(() => pickerContent()).toBeTruthy()
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('color-picker', () => {
  it('applies default size and radius classes', () => {
    const ui = useColorPickerStyle({})
    expect(ui.anchorSwatch()).toContain('size-5')
    expect(ui.anchorSwatch()).toContain('rounded-md')
    expect(ui.sliderTrack()).toContain('rounded-md')
    expect(ui.fieldInput()).toContain('rounded-md')
  })

  it('applies size variants', () => {
    expect(useColorPickerStyle({ size: 'sm' }).anchorSwatch()).toContain('size-4')
    expect(useColorPickerStyle({ size: 'md' }).anchorSwatch()).toContain('size-5')
    expect(useColorPickerStyle({ size: 'lg' }).anchorSwatch()).toContain('size-6')
  })

  it('applies radius variants', () => {
    expect(useColorPickerStyle({ radius: 'xs' }).anchorSwatch()).toContain('rounded-xs')
    expect(useColorPickerStyle({ radius: 'sm' }).anchorSwatch()).toContain('rounded-sm')
    expect(useColorPickerStyle({ radius: 'md' }).anchorSwatch()).toContain('rounded-md')
    expect(useColorPickerStyle({ radius: 'lg' }).anchorSwatch()).toContain('rounded-lg')
    expect(useColorPickerStyle({ radius: 'xl' }).anchorSwatch()).toContain('rounded-xl')
    expect(useColorPickerStyle({ radius: 'full' }).anchorSwatch()).toContain('rounded-full')
  })

  it('applies disabled state on the anchor', () => {
    expect(useColorPickerStyle({ disabled: true }).anchor()).toContain('is-disabled')
  })

  describe('given a color picker inside a labeled form field', () => {
    it('shows the bound hex, sets data-slot, and has no accessibility violations', async () => {
      const { wrapper: root } = mountColorPicker({ modelValue: '#ff0000' })
      expect(root.text()).toContain('#ff0000')
      await openPicker(root)
      const content = pickerContent()
      expect(content).toBeTruthy()
      expect(content?.getAttribute('data-slot')).toBe('color-picker')
      expect(await axe(root.element)).toHaveNoViolations()
    })

    it('renders default slot instead of the hex text', () => {
      const Root = defineComponent({
        setup() {
          return () =>
            h(Form, { defaultValues: { color: '#ff0000' } }, () =>
              h(
                FormField,
                { name: 'color', label: 'Color' },
                {
                  default: () =>
                    h(ColorPicker, { modelValue: '#ff0000' }, { default: () => 'Accent' }),
                },
              ),
            )
        },
      })
      wrapper = mount(Root, { attachTo: document.body })
      expect(wrapper.text()).toContain('Accent')
    })
  })
})
