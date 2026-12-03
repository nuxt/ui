<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'
import { createMenuController } from '@nuxt/ui/composables/createMenuController'
import Example from '../components/Example.vue'

const toast = useToast()
const log = (title: string) => toast.add({ title, duration: 2000 })

const account = [{
  type: 'group',
  label: 'My account',
  items: [{
    label: 'Profile',
    description: 'View your profile',
    icon: 'i-lucide-user',
    slot: 'profile' as const
  }, {
    label: 'Billing',
    description: 'Manage billing',
    icon: 'i-lucide-credit-card',
    shortcut: 'mod+alt+b',
    onSelect: () => log('Billing')
  }, {
    label: 'Settings',
    icon: 'i-lucide-cog',
    shortcut: 'mod+alt+s',
    onSelect: () => log('Settings')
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
    label: 'romhml',
    avatar: { src: 'https://github.com/romhml.png' }
  }, {
    label: 'sandros94',
    avatar: { src: 'https://github.com/sandros94.png' }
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
    shortcut: 'mod+alt+i'
  }, {
    type: 'separator'
  }, {
    type: 'submenu',
    label: 'More',
    description: 'Import from more sources',
    icon: 'i-lucide-circle-plus',
    items: ['Import from Slack', 'Import from Trello', 'Import from Asana']
  }]
}, {
  label: 'New team',
  icon: 'i-lucide-plus',
  shortcut: 'mod+alt+n',
  onSelect: () => new Promise(resolve => setTimeout(resolve, 2000))
}, {
  type: 'separator'
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  to: 'https://github.com/nuxt/ui',
  target: '_blank'
}, {
  label: 'Tooltip',
  icon: 'i-lucide-life-buoy',
  to: '/tooltip'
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
  shortcut: 'mod+alt+q',
  onSelect: () => log('Logout')
}] satisfies MenuItem[]

const view = [{
  label: 'Appearance',
  type: 'submenu',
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
  label: 'Refresh the Page',
  shortcut: 'mod+alt+r'
}, {
  label: 'Clear Cookies and Refresh',
  color: 'warning'
}, {
  label: 'Clear Cache and Refresh',
  destructive: true
}] satisfies MenuItem[]

const bookmarks = ref(true)
const position = ref<string | null>('bottom')

const settings = computed(() => [{
  type: 'checkbox',
  value: 'bookmarks',
  label: 'Show bookmarks',
  icon: 'i-lucide-bookmark',
  checked: bookmarks.value,
  onCheckedChange: (checked: boolean) => bookmarks.value = checked
}, {
  type: 'checkbox',
  value: 'urls',
  label: 'Show full URLs',
  defaultChecked: false
}, {
  type: 'separator'
}, {
  type: 'radio-group',
  name: 'position',
  label: 'Panel position',
  value: position.value,
  onValueChange: (value: string) => position.value = value,
  items: [{ value: 'top', label: 'Top' }, { value: 'bottom', label: 'Bottom' }, { value: 'right', label: 'Right', disabled: true }]
}] satisfies MenuItem[])

const open = ref(false)

type File = { name: string, size: string }

const files: File[] = [
  { name: 'Roadmap.pdf', size: '2.4 MB' },
  { name: 'Budget.xlsx', size: '860 KB' },
  { name: 'Team photo.jpg', size: '5.1 MB' }
]

const fileMenu = createMenuController<File>()

async function openFile(file: File, event: MouseEvent) {
  const result = await fileMenu.open({ payload: file, anchor: event.currentTarget as HTMLElement })
  log(`Closed with ${result.reason}`)
}

const zoom = ref(100)
</script>

<template>
  <Example title="Items" description="Groups, separators, submenus, shortcuts, links, a disabled item, a color, a custom slot and an item that stays pending for 2 seconds.">
    <UMenu :items="account" @action="value => log(`action: ${value}`)">
      <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />

      <template #profile-trailing>
        <UIcon name="i-lucide-badge-check" class="shrink-0 size-(--ui-control-icon-size) text-primary" />
      </template>
    </UMenu>

    <UMenu :items="account" arrow>
      <UButton label="Arrow" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Sizes">
    <UMenu v-for="size in (['xs', 'sm', 'md', 'lg', 'xl'] as const)" :key="size" :items="account" :size="size">
      <UButton :label="size" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Checkboxes and radio groups" description="They stay open. Controlled with checked and value, or uncontrolled with defaultChecked and defaultValue.">
    <UMenu
      :items="settings"
      @checked-change="(checked, details) => log(`${details.value} ${checked ? 'on' : 'off'}`)"
      @value-change="(value, details) => log(`${details.group}: ${value}`)"
    >
      <UButton label="Settings" color="neutral" variant="outline" />
    </UMenu>
    <span class="text-sm text-muted">bookmarks: {{ bookmarks }}, position: {{ position }}</span>
  </Example>

  <Example title="Context menu" description="The context slot is the right click area. With a tab stop, Shift+F10 opens it from the keyboard.">
    <UMenu :items="view" @action="value => log(`action: ${value}`)">
      <template #context>
        <div tabindex="0" class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm aspect-video w-72 outline-primary focus-visible:outline-2">
          Right click here
        </div>
      </template>
    </UMenu>

    <UMenu :items="view">
      <UButton label="Both" color="neutral" variant="outline" />

      <template #context>
        <div class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm h-24 w-48">
          Or right click here
        </div>
      </template>
    </UMenu>
  </Example>

  <Example title="Placement" description="content takes side, align, sideOffset, alignOffset and collisionPadding.">
    <UMenu v-for="side in (['top', 'right', 'bottom', 'left'] as const)" :key="side" :items="['Back', 'Forward', 'Reload']" :content="{ side, align: 'center' }" arrow>
      <UButton :label="side" color="neutral" variant="outline" />
    </UMenu>
    <UMenu :items="['Back', 'Forward', 'Reload']" :content="{ align: 'end', sideOffset: 16 }">
      <UButton label="align end, offset 16" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Modal" description="'pointer' by default: an outside press only closes. true locks scroll and makes the page inert. false lets the press through.">
    <UMenu :items="['Back', 'Forward', 'Reload']">
      <UButton label="pointer" color="neutral" variant="outline" />
    </UMenu>
    <UMenu :items="['Back', 'Forward', 'Reload']" modal>
      <UButton label="true" color="neutral" variant="outline" />
    </UMenu>
    <UMenu :items="['Back', 'Forward', 'Reload']" :modal="false">
      <UButton label="false" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Keeping the menu open" description="closeOnSelect set to false on an item, or event.preventDefault() in its onSelect.">
    <UMenu
      :items="[
        { label: 'Zoom in', icon: 'i-lucide-zoom-in', closeOnSelect: false, onSelect: () => zoom += 10 },
        { label: 'Zoom out', icon: 'i-lucide-zoom-out', onSelect: (e: Event) => { e.preventDefault(); zoom -= 10 } },
        { type: 'separator' },
        { label: 'Reset', onSelect: () => zoom = 100 }
      ]"
    >
      <UButton :label="`Zoom ${zoom}%`" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Presentation" description="A sheet, where submenus replace the current level. 'auto' does that on small touch screens.">
    <UMenu :items="account" presentation="sheet">
      <UButton label="Sheet" color="neutral" variant="outline" />
    </UMenu>
    <UMenu :items="account" presentation="auto">
      <UButton label="Auto" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Controlled" description="v-model:open, and a shortcut on the trigger: press mod+j.">
    <UMenu v-model:open="open" :items="['Back', 'Forward', 'Reload']" :trigger="{ shortcut: 'mod+j' }">
      <UButton label="Trigger" color="neutral" variant="outline" />
    </UMenu>
    <UButton :label="open ? 'Close' : 'Open'" color="neutral" variant="subtle" @click="open = !open" />
  </Example>

  <Example title="Triggers outside the menu" description="One menu for every row, opened through a controller with the row as payload.">
    <ul class="w-full max-w-sm divide-y divide-default text-sm">
      <li v-for="file in files" :key="file.name" class="flex items-center gap-2 py-1.5">
        {{ file.name }}
        <span class="text-muted">{{ file.size }}</span>
        <UButton
          icon="i-lucide-ellipsis"
          color="neutral"
          variant="ghost"
          size="sm"
          class="ms-auto"
          :aria-label="`Actions for ${file.name}`"
          @click="openFile(file, $event)"
        />
      </li>
    </ul>

    <UMenu
      :controller="fileMenu"
      :items="['Open', 'Rename', 'Duplicate', { type: 'separator' }, { label: 'Delete', destructive: true }]"
      :content="{ align: 'end' }"
      @action="value => log(`${value} ${fileMenu.getPayload()?.name}`)"
    >
      <template #content-top="{ payload }">
        <p class="px-2.5 pt-2 text-xs font-semibold text-strong">
          {{ payload?.name }}
        </p>
      </template>
    </UMenu>
  </Example>

  <Example title="Disabled" description="A disabled trigger, and one that stays focusable to host a tooltip.">
    <UMenu :items="['Unlock']" disabled>
      <UButton label="Locked" color="neutral" variant="outline" />
    </UMenu>
    <UMenu :items="['Unlock']" :trigger="{ disabled: true, focusableWhenDisabled: true }">
      <UButton label="Locked, focusable" color="neutral" variant="outline" />
    </UMenu>
  </Example>

  <Example title="Triggers" description="A bare text gets a button, any other element is the trigger itself.">
    <UMenu :items="['Back', 'Forward', 'Reload']">
      Plain text
    </UMenu>
    <UMenu :items="['Back', 'Forward', 'Reload']">
      <UAvatar src="https://github.com/benjamincanac.png" alt="Benjamin" as="button" />
    </UMenu>
  </Example>

  <Example title="Inside a clickable parent" description="A press in the menu bubbles to the row, since the menu renders in place.">
    <div class="flex items-center gap-3 rounded-md border border-default p-2 text-sm" @click="log('row clicked')">
      A clickable row
      <UMenu :items="['Back', 'Forward', 'Reload']">
        <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" aria-label="Actions" />
      </UMenu>
    </div>
  </Example>
</template>
