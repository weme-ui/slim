import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const useBreadcrumbStyle = createVariants({
  slots: {
    root: 'text-subtle',
    list: '',
    item: '',
    link: 'text-nowrap',
    icon: 'text-muted',
    separator: 'text-muted',
    separatorIcon: '',
  },

  variants: {
    active: {
      true: {
        item: 'text-highlighted font-medium',
      },
    },
    disabled: {
      true: {
        item: 'is-disabled',
      },
    },
    linkable: {
      true: {
        link: 'hover:(text-highlighted underline underline-offset-4 decoration-dotted)',
      },
    },
  },

  compoundSlots: [
    { slots: ['root', 'list', 'item', 'link'], class: 'flex items-center' },
    { slots: ['list', 'item', 'link'], class: 'gap-2' },
  ],
})

export type BreadcrumbStyleSlots = (typeof useBreadcrumbStyle)['slots']
export type BreadcrumbStyleProps = VariantProps<typeof useBreadcrumbStyle>
