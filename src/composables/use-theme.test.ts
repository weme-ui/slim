import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { useTheme } from './use-theme'

describe('useTheme', () => {
  it('returns default preferences and color helpers', () => {
    localStorage.removeItem('weme-theme-preferences')
    let preferences: ReturnType<typeof useTheme>['preferences'] | undefined
    let accent: string[] = []
    let neutral: string[] = []
    let raw: string | undefined
    let token: string | undefined
    let unset: string | undefined

    const Consumer = defineComponent({
      setup() {
        const theme = useTheme()
        preferences = theme.preferences
        accent = theme.getThemeColors()
        neutral = theme.getThemeColors('neutral')
        raw = theme.getThemeColorValue('#fff')
        token = theme.getThemeColorValue('ruby')
        unset = theme.getThemeColorValue('default')
        return () => h('span')
      },
    })

    const wrapper = mount(Consumer)
    expect(preferences?.value).toEqual({
      theme: 'default',
      appearance: 'auto',
      radius: 'default',
      scaling: 'default',
      accent: 'default',
      neutral: 'default',
    })
    expect(accent).toEqual(['default', 'ruby'])
    expect(neutral).toEqual(['default', 'slate'])
    expect(raw).toBe('#fff')
    expect(token).toBe('var(--ruby-9)')
    expect(unset).toBeUndefined()
    wrapper.unmount()
  })

  describe('given stored preferences', () => {
    it('reads appearance from localStorage', () => {
      localStorage.setItem(
        'weme-theme-preferences',
        JSON.stringify({
          theme: 'default',
          appearance: 'dark',
          radius: 'md',
          scaling: '100%',
          accent: 'ruby',
          neutral: 'slate',
        }),
      )

      let appearance = ''
      const Consumer = defineComponent({
        setup() {
          const { preferences } = useTheme()
          appearance = preferences.value.appearance
          return () =>
            h('span', {
              'data-appearance': preferences.value.appearance,
            })
        },
      })

      const wrapper = mount(Consumer)
      expect(appearance).toBe('dark')
      expect(wrapper.attributes('data-appearance')).toBe('dark')
      wrapper.unmount()
      localStorage.removeItem('weme-theme-preferences')
    })
  })
})
