import type { VariantProps } from '~/utils/styles'
import { createVariants } from '~/utils/styles'

export const usePopoverStyle = createVariants({
  slots: {
    content: [
      'bg-popover rounded-lg shadow-xl ring-(~ border) z-popover pointer-events-auto focus:outline-none',
      'will-change-[height,transform,opacity] origin-$reka-popover-content-transform-origin',
    ].join(' '),
    arrow: 'fill-popover stroke-border',
  },

  variants: {
    size: {
      sm: {
        content: 'p-sm',
      },
      md: {
        content: 'p-md',
      },
      lg: {
        content: 'p-lg',
      },
    },
  },

  defaultVariants: {
    size: 'md',
  },
})

export type PopoverStyleSlots = (typeof usePopoverStyle)['slots']
export type PopoverStyleProps = VariantProps<typeof usePopoverStyle>
