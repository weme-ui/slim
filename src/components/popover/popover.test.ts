import type { VueWrapper } from '@vue/test-utils'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { defineComponent, h, nextTick } from 'vue'
import Button from '../button/button.vue'
import { usePopoverStyle } from './popover.style'
import Popover from './popover.vue'

let wrapper: VueWrapper | undefined

function mountPopover(
  props: Record<string, unknown> = {},
  slots: Record<string, () => unknown> = {},
) {
  const Root = defineComponent({
    setup() {
      return () =>
        h(
          Popover,
          { asChild: true, ...props },
          {
            default: () => h(Button, { label: 'Open' }),
            content: () => 'Popover content',
            ...slots,
          },
        )
    },
  })

  wrapper = mount(Root, { attachTo: document.body })
  return wrapper
}

function popoverContent() {
  return document.body.querySelector('[role="dialog"]')
}

async function openByClick(root: VueWrapper) {
  await root.get('[data-slot="popover-trigger"]').trigger('click')
  await nextTick()
  await flushPromises()
  await expect.poll(() => popoverContent()).toBeTruthy()
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
})

describe('popover', () => {
  it('applies default size classes', () => {
    const ui = usePopoverStyle({})
    expect(ui.content()).toContain('p-md')
    expect(ui.content()).toContain('bg-popover')
    expect(ui.arrow()).toContain('fill-popover')
  })

  it('applies size variants', () => {
    expect(usePopoverStyle({ size: 'sm' }).content()).toContain('p-sm')
    expect(usePopoverStyle({ size: 'md' }).content()).toContain('p-md')
    expect(usePopoverStyle({ size: 'lg' }).content()).toContain('p-lg')
  })

  describe('given a click popover', () => {
    it('sets trigger data-slot and has no accessibility violations', async () => {
      const root = mountPopover()
      expect(root.get('[data-slot="popover-trigger"]').attributes('data-slot')).toBe(
        'popover-trigger',
      )
      await openByClick(root)
      expect(popoverContent()?.textContent).toContain('Popover content')
      expect(await axe(document.body)).toHaveNoViolations()
    })

    it('opens content when the trigger is clicked', async () => {
      const root = mountPopover()
      expect(popoverContent()).toBeFalsy()
      await openByClick(root)
      expect(popoverContent()?.textContent).toContain('Popover content')
    })

    it('renders an arrow by default and hides it when arrow is false', async () => {
      const root = mountPopover()
      await openByClick(root)
      expect(popoverContent()?.querySelector('svg')).toBeTruthy()
      wrapper?.unmount()

      const closed = mountPopover({ arrow: false })
      await openByClick(closed)
      expect(popoverContent()?.querySelector('svg')).toBeFalsy()
    })

    it('renders the anchor slot', async () => {
      const Root = defineComponent({
        setup() {
          return () =>
            h(
              Popover,
              { open: true },
              {
                anchor: () => h('div', 'Anchor'),
                content: () => 'Anchored',
              },
            )
        },
      })
      wrapper = mount(Root, { attachTo: document.body })
      await nextTick()
      expect(wrapper.get('[data-slot="popover-anchor"]').attributes('data-slot')).toBe(
        'popover-anchor',
      )
      expect(wrapper.text()).toContain('Anchor')
    })
  })
})
