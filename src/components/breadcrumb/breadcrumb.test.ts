import { mount } from '@vue/test-utils'
import { beforeAll, describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'
import { createMemoryHistory, createRouter } from 'vue-router'
import Icon from '../icon/icon.vue'
import Link from '../link/link.vue'
import { useBreadcrumbStyle } from './breadcrumb.style'
import Breadcrumb from './breadcrumb.vue'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: { template: '<div />' },
    },
  ],
})

beforeAll(async () => {
  await router.push('/')
  await router.isReady()
})

const items = [{ label: 'Home', to: '/' }, { label: 'Docs', to: '/docs' }, { label: 'Breadcrumb' }]

function mountBreadcrumb(
  props: Record<string, unknown> = {},
  slots?: Record<string, (...args: any[]) => unknown>,
) {
  return mount(Breadcrumb, {
    attachTo: document.body,
    props: { items, ...props },
    slots,
    global: {
      plugins: [router],
    },
  })
}

describe('breadcrumb', () => {
  it('applies default layout classes', () => {
    const ui = useBreadcrumbStyle({})
    expect(ui.root()).toContain('text-subtle')
    expect(ui.root()).toContain('flex')
    expect(ui.root()).toContain('items-center')
    expect(ui.list()).toContain('flex')
    expect(ui.list()).toContain('gap-2')
    expect(ui.item()).toContain('flex')
    expect(ui.item()).toContain('gap-2')
    expect(ui.link()).toContain('text-nowrap')
    expect(ui.link()).toContain('flex')
    expect(ui.icon()).toContain('text-muted')
    expect(ui.separator()).toContain('text-muted')
  })

  it('applies active, disabled, and linkable variants', () => {
    const active = useBreadcrumbStyle({ active: true })
    expect(active.item()).toContain('text-highlighted')
    expect(active.item()).toContain('font-medium')

    const disabled = useBreadcrumbStyle({ disabled: true })
    expect(disabled.item()).toContain('is-disabled')

    const linkable = useBreadcrumbStyle({ linkable: true })
    expect(linkable.link()).toContain(
      'hover:(text-highlighted underline underline-offset-4 decoration-dotted)',
    )
  })

  describe('given a breadcrumb trail', () => {
    it('sets data-slot and has no accessibility violations', async () => {
      const wrapper = mountBreadcrumb()
      expect(wrapper.attributes('data-slot')).toBe('breadcrumb')
      expect(await axe(wrapper.element)).toHaveNoViolations()
      wrapper.unmount()
    })

    it('marks the last item as active and links earlier items', () => {
      const wrapper = mountBreadcrumb()
      const lis = wrapper.findAll('li')
      expect(lis).toHaveLength(3)
      expect(lis[0].attributes('data-active')).toBeUndefined()
      expect(lis[2].attributes('data-active')).toBe('')
      expect(lis[2].classes()).toContain('text-highlighted')
      expect(wrapper.findAllComponents(Link)).toHaveLength(2)
      wrapper.unmount()
    })

    it('keeps the first occurrence when labels repeat', () => {
      const wrapper = mountBreadcrumb({
        items: [{ label: 'Home', to: '/' }, { label: 'Home', to: '/other' }, { label: 'Docs' }],
      })
      expect(wrapper.findAll('li')).toHaveLength(2)
      expect(wrapper.text()).toContain('Home')
      expect(wrapper.text()).toContain('Docs')
      wrapper.unmount()
    })

    it('renders the text separator by default and an icon when separatorIcon is set', () => {
      const text = mountBreadcrumb()
      expect(text.findAll('span').some((node) => node.text() === '/')).toBe(true)
      text.unmount()

      const icon = mountBreadcrumb({ separatorIcon: 'ri:arrow-right-s-line' })
      const icons = icon.findAllComponents(Icon)
      expect(icons.some((node) => node.props('name') === 'ri:arrow-right-s-line')).toBe(true)
      expect(icon.text()).not.toContain('/')
      icon.unmount()
    })

    it('renders item icons and disabled items', () => {
      const wrapper = mountBreadcrumb({
        items: [
          { label: 'Home', icon: 'ri:home-4-line', to: '/' },
          { label: 'Archive', to: '/archive', disabled: true },
          { label: 'Here' },
        ],
      })
      expect(wrapper.findComponent(Icon).props('name')).toBe('ri:home-4-line')
      const lis = wrapper.findAll('li')
      expect(lis[1].classes()).toContain('is-disabled')
      wrapper.unmount()
    })
  })
})
