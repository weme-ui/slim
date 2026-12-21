import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick, ref } from 'vue'
import FormField from '../form-field/form-field.vue'
import Form from '../form/form.vue'
import Icon from '../icon/icon.vue'
import { useColorSwatchPickerStyle } from './color-swatch-picker.style'
import ColorSwatchPicker from './color-swatch-picker.vue'

const defaultColors = ['#e5484d', '#3e63dd', '#30a46c']

function mountPicker(pickerProps: Record<string, unknown> = {}) {
  const model = ref<string | undefined>(pickerProps.modelValue as string | undefined)

  const Root = defineComponent({
    setup() {
      return () =>
        h(ColorSwatchPicker as any, {
          ...pickerProps,
          colors: (pickerProps.colors as string[] | undefined) ?? defaultColors,
          modelValue: model.value,
          'onUpdate:modelValue': (value: string) => {
            model.value = value
          },
        })
    },
  })

  const wrapper = mount(Root, { attachTo: document.body })
  return { wrapper, model }
}

describe('color-swatch-picker', () => {
  it('applies default horizontal orientation and md size', () => {
    const ui = useColorSwatchPickerStyle({})
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('gap-3')
    expect(ui.root()).not.toContain('flex-col')
    expect(ui.swatch()).toContain('size-6')
    expect(ui.item()).toContain('rounded-full')
  })

  it('applies size variants', () => {
    const sm = useColorSwatchPickerStyle({ size: 'sm' })
    expect(sm.root()).toContain('gap-2')
    expect(sm.swatch()).toContain('size-4')

    const lg = useColorSwatchPickerStyle({ size: 'lg' })
    expect(lg.root()).toContain('gap-4')
    expect(lg.swatch()).toContain('size-8')
  })

  it('applies vertical orientation', () => {
    expect(useColorSwatchPickerStyle({ orientation: 'vertical' }).root()).toContain('flex-col')
    expect(useColorSwatchPickerStyle({ orientation: 'horizontal' }).root()).not.toContain(
      'flex-col',
    )
  })

  it('applies custom slot item styles', () => {
    const ui = useColorSwatchPickerStyle({ custom: true, size: 'md' })
    expect(ui.item()).toContain('rounded-md')
    expect(ui.item()).toContain('p-1')
    expect(ui.item()).not.toContain('rounded-full')
  })

  describe('given a color swatch picker', () => {
    it('sets data-slot and renders each color as a radio', () => {
      const { wrapper } = mountPicker({ defaultValue: '#3e63dd' })
      const root = wrapper.get('[data-slot="color-swatch-picker"]')
      expect(root.attributes('role')).toBe('radiogroup')
      expect(wrapper.findAll('[role="radio"]')).toHaveLength(3)
      wrapper.unmount()
    })

    it('selects the default value', () => {
      const wrapper = mount(ColorSwatchPicker, {
        attachTo: document.body,
        props: {
          colors: defaultColors,
          defaultValue: '#3e63dd',
        },
      })
      const checked = wrapper.get('[data-state="checked"]')
      expect(checked.attributes('aria-checked')).toBe('true')
      expect(checked.attributes('aria-label')).toBe('#3e63dd')
      wrapper.unmount()
    })

    it('selects a value when an item is clicked', async () => {
      const { wrapper, model } = mountPicker()
      await wrapper.findAll('[role="radio"]')[1].trigger('click')
      await nextTick()
      expect(model.value).toBe('#3e63dd')
      wrapper.unmount()
    })

    it('emits change when the value updates', async () => {
      const { wrapper } = mountPicker()
      await wrapper.findAll('[role="radio"]')[2].trigger('click')
      await nextTick()
      const payloads = wrapper
        .findComponent(ColorSwatchPicker)
        .emitted('change')
        ?.map((item) => item[0])
      expect(payloads).toContain('#30a46c')
      wrapper.unmount()
    })

    it('does not select when the group is disabled', async () => {
      const { wrapper, model } = mountPicker({ disabled: true })
      await wrapper.findAll('[role="radio"]')[0].trigger('click')
      expect(model.value).toBeUndefined()
      expect(wrapper.findComponent(ColorSwatchPicker).emitted('change')).toBeUndefined()
      wrapper.unmount()
    })

    it('renders default slot instead of the swatch', () => {
      const wrapper = mount(ColorSwatchPicker, {
        attachTo: document.body,
        props: { colors: defaultColors },
        slots: {
          default: () => h(Icon, { name: 'ri:checkbox-blank-circle-fill' }),
        },
      })
      expect(wrapper.findComponent(Icon).exists()).toBe(true)
      wrapper.unmount()
    })
  })

  describe('given a picker inside a form field', () => {
    it('has no accessibility violations', async () => {
      const model = ref('#3e63dd')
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
                  {
                    name: 'color',
                    label: 'Color',
                    nativeLabel: false,
                  },
                  {
                    default: () =>
                      h(ColorSwatchPicker as any, {
                        colors: defaultColors,
                        modelValue: model.value,
                        'onUpdate:modelValue': (value: string) => {
                          model.value = value
                        },
                      }),
                  },
                ),
            )
        },
      })
      const wrapper = mount(Root, { attachTo: document.body })
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })
  })
})
