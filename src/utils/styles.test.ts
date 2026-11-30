import { describe, it, expect } from 'vitest'
import { cn } from './styles'

describe('styles', () => {
  it('should be not merge theme colors and text sizes', () => {
    const result = cn('text-nowrap text-red text-inverted text-3')
    expect(result).toMatchInlineSnapshot(`"text-nowrap text-inverted text-3"`)
  })

  it('should be merge button shortcuts', () => {
    const result = cn('btn-default btn-default-outline')
    expect(result).toMatchInlineSnapshot(`"btn-default-outline"`)
  })

  it('should be merge box shortcuts', () => {
    const result = cn('box-default box-default-outline')
    expect(result).toMatchInlineSnapshot(`"box-default-outline"`)
  })

  it('should be merge anchor shortcuts', () => {
    const result = cn('anchor-default anchor-default-outline')
    expect(result).toMatchInlineSnapshot(`"anchor-default-outline"`)
  })

  it('should be merge variant', () => {
    const result = cn('focus-visible:outline-none focus-visible:outline-accent')

    expect(result).toMatchInlineSnapshot(`"focus-visible:outline-accent"`)
  })

  it('should be merge variant', () => {
    const result = cn('outline-none shrink-0 pointer-events-none', undefined)

    expect(result).toMatchInlineSnapshot(`"outline-none shrink-0 pointer-events-none"`)
  })
})
