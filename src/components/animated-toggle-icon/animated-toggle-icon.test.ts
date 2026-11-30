import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick } from 'vue'
import Icon from '../icon/icon.vue'
import AnimatedToggleIcon from './animated-toggle-icon.vue'

describe('animated-toggle-icon', () => {
  describe('given an unselected icon', () => {
    it('sets data-slot, omits data-active, and renders icon', async () => {
      const wrapper = mount(AnimatedToggleIcon, {
        attachTo: document.body,
        props: {
          icon: 'ri:checkbox-blank-line',
          activeIcon: 'ri:checkbox-line',
          active: false,
        },
      })
      await nextTick()
      const root = wrapper.get('[data-slot="animated-toggle-icon"]')
      expect(root.attributes('data-active')).toBeUndefined()
      expect(wrapper.findComponent(Icon).props('name')).toBe('ri:checkbox-blank-line')
      wrapper.unmount()
    })

    it('has no accessibility violations', async () => {
      const wrapper = mount(AnimatedToggleIcon, {
        attachTo: document.body,
        props: {
          icon: 'ri:checkbox-blank-line',
          active: false,
          'aria-hidden': true,
        },
      })
      await nextTick()
      expect(
        await axe(wrapper.element, {
          rules: {
            // Iconify SVG uses role="img" without alt.
            'svg-img-alt': { enabled: false },
          },
        }),
      ).toHaveNoViolations()
      wrapper.unmount()
    })
  })

  describe('given a active icon', () => {
    it('sets data-active and renders activeIcon', async () => {
      const wrapper = mount(AnimatedToggleIcon, {
        attachTo: document.body,
        props: {
          icon: 'ri:checkbox-blank-line',
          activeIcon: 'ri:checkbox-line',
          active: true,
        },
      })
      await nextTick()
      expect(wrapper.get('[data-slot="animated-toggle-icon"]').attributes('data-active')).toBe('')
      expect(wrapper.findComponent(Icon).props('name')).toBe('ri:checkbox-line')
      wrapper.unmount()
    })

    it('falls back to icon when activeIcon is omitted', async () => {
      const wrapper = mount(AnimatedToggleIcon, {
        attachTo: document.body,
        props: {
          icon: 'ri:star-line',
          active: true,
        },
      })
      await nextTick()
      expect(wrapper.findComponent(Icon).props('name')).toBe('ri:star-line')
      wrapper.unmount()
    })
  })
})
