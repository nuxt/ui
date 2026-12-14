import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'w-full relative',
    table: 'w-full table-fixed border-separate border-spacing-x-0 hidden md:table h-fit',
    list: 'md:hidden flex flex-col gap-6 w-full',
    item: 'p-6 flex flex-col border border-default rounded-lg',
    caption: 'sr-only',
    thead: '',
    tbody: '',
    tr: '',
    th: 'py-4 font-normal text-start border-b border-default',
    td: 'px-6 py-4 text-center border-b border-default',
    tier: 'p-6 text-start font-normal align-top h-full',
    tierWrapper: 'flex flex-col md:h-full',
    tierTitleWrapper: 'flex items-center gap-3',
    tierTitle: 'text-lg font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong',
    tierDescription: 'text-sm font-normal text-muted mt-1',
    tierBadge: 'truncate',
    tierPriceWrapper: 'flex items-center gap-1 mt-4',
    tierPrice: 'text-strong text-3xl sm:text-4xl font-semibold',
    tierDiscount: 'text-muted line-through text-xl sm:text-2xl',
    tierBilling: 'flex flex-col justify-between min-w-0',
    tierBillingPeriod: 'text-default truncate text-xs font-medium',
    tierBillingCycle: 'text-muted truncate text-xs font-medium',
    tierButton: 'mt-6 md:mt-auto md:pt-6',
    tierFeatureIcon: 'size-4 shrink-0',
    section: 'mt-6 flex flex-col gap-2',
    sectionTitle: 'font-semibold text-sm text-strong',
    feature: 'flex items-center justify-between gap-1',
    featureTitle: 'text-sm text-default',
    featureValue: 'text-sm text-muted flex justify-center min-w-5'
  },
  variants: {
    section: {
      true: {
        tr: '*:pt-8'
      }
    },
    active: {
      true: {
        tierFeatureIcon: 'text-primary'
      }
    },
    highlight: {
      true: {
        tier: 'bg-tint bg-clip-padding border-x border-t border-default rounded-t-lg',
        td: 'bg-tint bg-clip-padding border-x border-default',
        item: 'bg-tint bg-clip-padding'
      }
    }
  }
})
