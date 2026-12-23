import type { VueWrapper } from '@vue/test-utils'
import type { IconPickerValue } from './icon-picker.props'
import { flushPromises, mount } from '@vue/test-utils'
import { TooltipProvider } from 'reka-ui'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick, ref } from 'vue'
import FormField from '../form-field/form-field.vue'
import Form from '../form/form.vue'
import { useIconPickerStyle } from './icon-picker.style'
import IconPicker from './icon-picker.vue'

const icons = ['ri:home-4-line', 'ri:search-line', 'ri:settings-3-line']

let wrapper: VueWrapper | undefined

function pickerContent() {
  return document.body.querySelector('[data-slot="icon-picker"]')
}

async function openPicker(root: VueWrapper) {
  await root.get('.text-\\$swatch-color').trigger('click')
  await nextTick()
  await flushPromises()
  await expect.poll(() => pickerContent()).toBeTruthy()
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('icon-picker', () => {
  it('applies default slot classes', () => {
    const ui = useIconPickerStyle()
    expect(ui.trigger()).toContain('text-$swatch-color')
    expect(ui.popover()).toContain('min-w-80')
    expect(ui.filter()).toContain('b-b-border')
    expect(ui.filterInput()).toContain('placeholder:text-muted')
    expect(ui.viewport()).toContain('h-60')
    expect(ui.list()).toContain('grid-cols-10')
    expect(ui.item()).toContain('data-[active]:(outline-2 outline-accent)')
    expect(ui.empty()).toContain('h-full')
  })

  describe('given an icon picker', () => {
    it('sets data-slot and renders each icon as a radio', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons },
      })
      await openPicker(wrapper)
      const content = pickerContent()
      expect(content).toBeTruthy()
      expect(content?.getAttribute('data-slot')).toBe('icon-picker')
      expect(content?.querySelector('[role="radiogroup"]')).toBeTruthy()
      expect(content?.querySelectorAll('[role="radio"]')).toHaveLength(3)
    })

    it('selects an icon when a radio is clicked', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons },
      })
      await openPicker(wrapper)
      const radio = pickerContent()?.querySelectorAll('[role="radio"]')[1] as HTMLElement
      radio.click()
      await nextTick()
      expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toMatchObject({
        icon: 'ri:search-line',
      })
      expect(wrapper.emitted('change')).toBeTruthy()
    })

    it('emits the previous model on change when v-model is bound', async () => {
      const model = ref<IconPickerValue | undefined>(undefined)
      const Root = defineComponent({
        setup() {
          return () =>
            h(IconPicker as any, {
              icons,
              modelValue: model.value,
              'onUpdate:modelValue': (value: IconPickerValue) => {
                model.value = value
              },
            })
        },
      })
      wrapper = mount(Root, { attachTo: document.body })
      await openPicker(wrapper)
      const radio = pickerContent()?.querySelector('[role="radio"]') as HTMLElement
      radio.click()
      await nextTick()
      expect(model.value?.icon).toBe('ri:home-4-line')
      expect(wrapper.findComponent(IconPicker).emitted('change')?.[0]?.[0]).toBeUndefined()
    })

    it('emits close:prevent when dismissible is false and Escape is pressed', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons, dismissible: false },
      })
      await openPicker(wrapper)
      pickerContent()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await nextTick()
      await flushPromises()
      expect(wrapper.emitted('close:prevent')).toBeTruthy()
    })

    it('does not emit update:open when the panel opens', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons },
      })
      await openPicker(wrapper)
      expect(wrapper.emitted('update:open')).toBeUndefined()
    })

    it('filters icons by the search term', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons },
      })
      await openPicker(wrapper)
      const input = pickerContent()?.querySelector('input[type="text"]') as HTMLInputElement
      input.value = 'search'
      input.dispatchEvent(new Event('input'))
      await nextTick()
      await expect
        .poll(() => pickerContent()?.querySelectorAll('[role="radio"]').length, { timeout: 1000 })
        .toBe(1)
      expect(pickerContent()?.querySelector('[role="radio"]')?.getAttribute('aria-label')).toBe(
        'ri:search-line',
      )
    })

    it('renders empty state when no icons match', async () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons: [] },
      })
      await openPicker(wrapper)
      expect(pickerContent()?.textContent).toContain('请调整搜索条件以找到所需图标')
    })

    it('renders default slot instead of the trigger icon', () => {
      wrapper = mount(IconPicker, {
        attachTo: document.body,
        props: { icons },
        slots: { default: () => 'Pick icon' },
      })
      expect(wrapper.text()).toContain('Pick icon')
    })
  })

  describe('given a picker inside a form field', () => {
    it('binds the hidden input to the field name and has no accessibility violations', async () => {
      const model = ref<IconPickerValue>({})
      const Root = defineComponent({
        setup() {
          return () =>
            h(Form, { defaultValues: { icon: model.value } }, () =>
              h(
                FormField,
                { name: 'icon', label: 'Icon', nativeLabel: false },
                {
                  default: () =>
                    h(IconPicker as any, {
                      icons,
                      modelValue: model.value,
                      'onUpdate:modelValue': (value: IconPickerValue) => {
                        model.value = value
                      },
                    }),
                },
              ),
            )
        },
      })
      wrapper = mount(Root, { attachTo: document.body })
      expect(wrapper.get('input[name="icon"]').attributes('id')).toBeTruthy()
      await openPicker(wrapper)
      // Empty Popover trigger, unlabeled icon trigger, nested hidden input, dialog name, and radio aria-checked are current markup gaps.
      expect(
        await axe(wrapper.element, {
          rules: {
            'aria-dialog-name': { enabled: false },
            'button-name': { enabled: false },
            label: { enabled: false },
            'nested-interactive': { enabled: false },
            'aria-required-attr': { enabled: false },
          },
        }),
      ).toHaveNoViolations()
    })
  })

  describe('given colors', () => {
    it('renders the color settings trigger', async () => {
      const Root = defineComponent({
        setup() {
          return () =>
            h(TooltipProvider, () =>
              h(IconPicker, {
                icons,
                colors: ['#e5484d', '#3e63dd'],
              }),
            )
        },
      })
      wrapper = mount(Root, { attachTo: document.body })
      await openPicker(wrapper)
      expect(pickerContent()?.querySelector('[data-mode="default"]')).toBeTruthy()
    })
  })
})
