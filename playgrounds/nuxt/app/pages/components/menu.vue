<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'
import theme from '#build/ui/menu'

const loading = ref(false)

const items = computed(() => [{
  type: 'group',
  label: 'My account',
  items: [{
    label: 'Profile',
    description: 'View your profile',
    icon: 'i-lucide-user',
    slot: 'custom' as const,
    onSelect() {
      console.log('Profile clicked')
    }
  }, {
    label: 'Billing',
    description: 'Manage billing',
    icon: 'i-lucide-credit-card',
    shortcut: 'mod+b',
    onSelect() {
      console.log('Billing clicked')
    }
  }, {
    label: 'Settings',
    icon: 'i-lucide-cog',
    shortcut: '?',
    onSelect() {
      console.log('Settings clicked')
    }
  }]
}, {
  type: 'separator'
}, {
  type: 'submenu',
  label: 'Team',
  icon: 'i-lucide-users',
  items: [{
    label: 'benjamincanac',
    avatar: { src: 'https://github.com/benjamincanac.png' }
  }, {
    label: 'HugoRCD',
    avatar: { src: 'https://github.com/HugoRCD.png' }
  }, {
    label: 'romhml',
    avatar: { src: 'https://github.com/romhml.png' }
  }, {
    label: 'sandros94',
    avatar: { src: 'https://github.com/sandros94.png' }
  }, {
    label: 'hywax',
    avatar: { src: 'https://github.com/hywax.png' }
  }, {
    label: 'J-Michalek',
    avatar: { src: 'https://github.com/J-Michalek.png' }
  }, {
    label: 'genu',
    avatar: { src: 'https://github.com/genu.png' }
  }]
}, {
  type: 'submenu',
  label: 'Invite users',
  icon: 'i-lucide-user-plus',
  items: [{
    label: 'Invite by email',
    icon: 'i-lucide-send-horizontal'
  }, {
    label: 'Invite by link',
    icon: 'i-lucide-link',
    shortcut: 'mod+i',
    onSelect() {
      console.log('Invite by link clicked')
    }
  }, {
    type: 'separator'
  }, {
    type: 'submenu',
    label: 'More',
    description: 'Import from more sources',
    icon: 'i-lucide-circle-plus',
    items: [{
      label: 'Import from Slack',
      icon: 'i-simple-icons-slack',
      to: 'https://slack.com',
      target: '_blank'
    }, {
      label: 'Import from Trello',
      icon: 'i-simple-icons-trello',
      onSelect() {
        console.log('Import from Trello clicked')
      }
    }, {
      label: 'Import from Asana',
      icon: 'i-simple-icons-asana',
      onSelect() {
        console.log('Import from Asana clicked')
      }
    }]
  }]
}, {
  label: 'New team',
  icon: 'i-lucide-plus',
  shortcut: 'mod+alt+n',
  loading: loading.value,
  closeOnSelect: false,
  onSelect() {
    loading.value = true
    setTimeout(() => {
      loading.value = false
    }, 2000)
  }
}, {
  type: 'separator'
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  to: 'https://github.com/nuxt/ui',
  target: '_blank'
}, {
  label: 'Support',
  icon: 'i-lucide-life-buoy',
  to: '/components/menu'
}, {
  type: 'separator'
}, {
  label: 'Keyboard Shortcuts',
  icon: 'i-lucide-key-round'
}, {
  label: 'API',
  icon: 'i-lucide-box',
  disabled: true
}, {
  type: 'separator'
}, {
  label: 'Logout',
  icon: 'i-lucide-log-out',
  color: 'error',
  shortcut: 'mod+shift+q',
  onSelect() {
    console.log('Logout clicked')
  }
}] satisfies MenuItem[])

const contextItems = [{
  type: 'submenu',
  label: 'Appearance',
  description: 'Change the appearance of the app',
  items: [{
    type: 'radio-group',
    name: 'appearance',
    defaultValue: 'system',
    items: [{
      value: 'system',
      label: 'System',
      icon: 'i-lucide-monitor'
    }, {
      value: 'light',
      label: 'Light',
      icon: 'i-lucide-sun'
    }, {
      value: 'dark',
      label: 'Dark',
      icon: 'i-lucide-moon'
    }]
  }]
}, {
  type: 'separator'
}, {
  type: 'group',
  label: 'View',
  items: [{
    type: 'checkbox',
    value: 'sidebar',
    label: 'Show Sidebar',
    defaultChecked: true
  }, {
    type: 'checkbox',
    value: 'toolbar',
    label: 'Show Toolbar'
  }, {
    label: 'Collapse Pinned Tabs',
    disabled: true
  }]
}, {
  type: 'separator'
}, {
  label: 'Refresh the Page'
}, {
  label: 'Clear Cookies and Refresh',
  color: 'warning'
}, {
  label: 'Clear Cache and Refresh',
  color: 'error'
}, {
  type: 'separator'
}, {
  type: 'submenu',
  label: 'Developer',
  items: [{
    label: 'View Source',
    description: 'View the source code of the app',
    onSelect() {
      console.log('View Source clicked')
    }
  }, {
    label: 'Developer Tools',
    onSelect() {
      console.log('Developer Tools clicked')
    }
  }, {
    type: 'separator'
  }, {
    label: 'Inspect Elements',
    onSelect() {
      console.log('Inspect Elements clicked')
    }
  }, {
    type: 'separator'
  }, {
    label: 'JavaScript Console',
    onSelect() {
      console.log('JavaScript Console clicked')
    }
  }]
}] satisfies MenuItem[]

const sizes = Object.keys(theme.variants.size)

const attrs = reactive({
  size: [theme.defaultVariants.size]
})

const arrow = ref(false)
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.size" :items="sizes" multiple placeholder="Size" />
    <USwitch v-model="arrow" label="Arrow" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UMenu :items="items" :arrow="arrow" :content="{ side: 'bottom', align: 'start' }" v-bind="props">
      <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />

      <template #custom-trailing>
        <UIcon name="i-lucide-badge-check" class="shrink-0 size-(--ui-control-icon-size) text-primary" />
      </template>
    </UMenu>

    <UMenu :items="contextItems" v-bind="props">
      <template #context>
        <div tabindex="0" class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm aspect-video w-72 outline-primary focus-visible:outline-2">
          Right click here
        </div>
      </template>
    </UMenu>
  </Matrix>
</template>
