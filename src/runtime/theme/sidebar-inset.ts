import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative flex flex-col flex-1 min-w-0'
  },
  variants: {
    // Reads the Sidebar before it (`peer`): an inset Sidebar boxes the page above its breakpoint, where the Sidebar gap holds the space on its side unless it slid away
    breakpoint: {
      'sm': {
        root: 'sm:peer-data-[variant=inset]:m-4 sm:peer-data-[variant=inset]:peer-not-data-[side=end]:peer-not-data-[collapsible=offcanvas]:ms-0 sm:peer-data-[variant=inset]:peer-data-[side=end]:peer-not-data-[collapsible=offcanvas]:me-0 sm:peer-data-[variant=inset]:overflow-hidden sm:peer-data-[variant=inset]:rounded-lg sm:peer-data-[variant=inset]:bg-default sm:peer-data-[variant=inset]:ring sm:peer-data-[variant=inset]:ring-default sm:peer-data-[variant=inset]:shadow-xs'
      },
      'md': {
        root: 'md:peer-data-[variant=inset]:m-4 md:peer-data-[variant=inset]:peer-not-data-[side=end]:peer-not-data-[collapsible=offcanvas]:ms-0 md:peer-data-[variant=inset]:peer-data-[side=end]:peer-not-data-[collapsible=offcanvas]:me-0 md:peer-data-[variant=inset]:overflow-hidden md:peer-data-[variant=inset]:rounded-lg md:peer-data-[variant=inset]:bg-default md:peer-data-[variant=inset]:ring md:peer-data-[variant=inset]:ring-default md:peer-data-[variant=inset]:shadow-xs'
      },
      'lg': {
        root: 'lg:peer-data-[variant=inset]:m-4 lg:peer-data-[variant=inset]:peer-not-data-[side=end]:peer-not-data-[collapsible=offcanvas]:ms-0 lg:peer-data-[variant=inset]:peer-data-[side=end]:peer-not-data-[collapsible=offcanvas]:me-0 lg:peer-data-[variant=inset]:overflow-hidden lg:peer-data-[variant=inset]:rounded-lg lg:peer-data-[variant=inset]:bg-default lg:peer-data-[variant=inset]:ring lg:peer-data-[variant=inset]:ring-default lg:peer-data-[variant=inset]:shadow-xs'
      },
      'xl': {
        root: 'xl:peer-data-[variant=inset]:m-4 xl:peer-data-[variant=inset]:peer-not-data-[side=end]:peer-not-data-[collapsible=offcanvas]:ms-0 xl:peer-data-[variant=inset]:peer-data-[side=end]:peer-not-data-[collapsible=offcanvas]:me-0 xl:peer-data-[variant=inset]:overflow-hidden xl:peer-data-[variant=inset]:rounded-lg xl:peer-data-[variant=inset]:bg-default xl:peer-data-[variant=inset]:ring xl:peer-data-[variant=inset]:ring-default xl:peer-data-[variant=inset]:shadow-xs'
      },
      '2xl': {
        root: '2xl:peer-data-[variant=inset]:m-4 2xl:peer-data-[variant=inset]:peer-not-data-[side=end]:peer-not-data-[collapsible=offcanvas]:ms-0 2xl:peer-data-[variant=inset]:peer-data-[side=end]:peer-not-data-[collapsible=offcanvas]:me-0 2xl:peer-data-[variant=inset]:overflow-hidden 2xl:peer-data-[variant=inset]:rounded-lg 2xl:peer-data-[variant=inset]:bg-default 2xl:peer-data-[variant=inset]:ring 2xl:peer-data-[variant=inset]:ring-default 2xl:peer-data-[variant=inset]:shadow-xs'
      }
    },
    transition: {
      true: {
        root: 'transition-[margin] duration-200 ease-out motion-reduce:transition-none'
      }
    }
  }
})
