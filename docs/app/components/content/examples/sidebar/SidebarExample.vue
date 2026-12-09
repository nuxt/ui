<script setup lang="ts">
import type { MenuItem, NavigationMenuItem } from '@nuxt/ui'

const open = ref(true)

const colorMode = useColorMode()

const teams = ref([{
  label: 'Nuxt',
  avatar: {
    src: 'https://github.com/nuxt.png',
    alt: 'Nuxt'
  }
}, {
  label: 'Vue',
  avatar: {
    src: 'https://github.com/vuejs.png',
    alt: 'Vue'
  }
}, {
  label: 'UnJS',
  avatar: {
    src: 'https://github.com/unjs.png',
    alt: 'UnJS'
  }
}])
const selectedTeam = ref(teams.value[0])

const teamsItems = computed<MenuItem[]>(() => {
  return [...teams.value.map((team, index) => ({
    ...team,
    shortcut: `mod+${index + 1}`,
    onSelect() {
      selectedTeam.value = team
    }
  })), {
    type: 'separator'
  }, {
    label: 'Create team',
    icon: 'i-lucide-circle-plus'
  }]
})

function getItems(state: 'collapsed' | 'expanded') {
  return [{
    label: 'Inbox',
    icon: 'i-lucide-inbox',
    badge: '4'
  }, {
    label: 'Issues',
    icon: 'i-lucide-square-dot'
  }, {
    label: 'Activity',
    icon: 'i-lucide-square-activity'
  }, {
    label: 'Settings',
    icon: 'i-lucide-settings',
    defaultOpen: true,
    children: state === 'expanded'
      ? [{
          label: 'General',
          icon: 'i-lucide-house'
        }, {
          label: 'Team',
          icon: 'i-lucide-users'
        }, {
          label: 'Billing',
          icon: 'i-lucide-credit-card'
        }]
      : []
  }] satisfies NavigationMenuItem[]
}

const user = ref({
  name: 'Benjamin Canac',
  avatar: {
    src: 'https://github.com/benjamincanac.png',
    alt: 'Benjamin Canac'
  }
})

const userItems = computed<MenuItem[]>(() => [{
  label: 'Profile',
  icon: 'i-lucide-user'
}, {
  label: 'Billing',
  icon: 'i-lucide-credit-card'
}, {
  label: 'Settings',
  icon: 'i-lucide-settings',
  to: '/settings'
}, {
  type: 'separator'
}, {
  type: 'submenu',
  label: 'Appearance',
  icon: 'i-lucide-sun-moon',
  items: [{
    type: 'radio-group',
    name: 'appearance',
    value: colorMode.value,
    items: [{
      value: 'light',
      label: 'Light',
      icon: 'i-lucide-sun'
    }, {
      value: 'dark',
      label: 'Dark',
      icon: 'i-lucide-moon'
    }],
    onValueChange(value) {
      colorMode.preference = value
    }
  }]
}, {
  type: 'separator'
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  to: 'https://github.com/nuxt/ui',
  target: '_blank'
}, {
  label: 'Log out',
  icon: 'i-lucide-log-out'
}])
</script>

<template>
  <div class="flex flex-1">
    <USidebar
      v-model:open="open"
      collapsible="icon"
      rail
      :ui="{
        container: 'h-full',
        inner: 'bg-soft/25 divide-transparent',
        body: 'py-0'
      }"
    >
      <template #header>
        <UMenu
          :items="teamsItems"
          :content="{ collisionPadding: 12 }"
          :ui="{ content: 'w-(--anchor-width) min-w-48' }"
        >
          <UButton
            v-bind="selectedTeam"
            trailing-icon="i-lucide-chevrons-up-down"
            color="neutral"
            variant="ghost"
            square
            class="w-full data-open:bg-soft overflow-hidden"
            :ui="{
              trailingIcon: 'text-faint ms-auto'
            }"
          />
        </UMenu>
      </template>

      <template #default="{ state }">
        <UNavigationMenu
          :key="state"
          :items="getItems(state)"
          orientation="vertical"
          square
          :ui="{ link: 'overflow-hidden' }"
        />
      </template>

      <template #footer>
        <UMenu
          :items="userItems"
          :content="{ align: 'center', collisionPadding: 12 }"
          :ui="{ content: 'w-(--anchor-width) min-w-48' }"
        >
          <UButton
            v-bind="user"
            :label="user?.name"
            trailing-icon="i-lucide-chevrons-up-down"
            color="neutral"
            variant="ghost"
            square
            class="w-full data-open:bg-soft overflow-hidden"
            :ui="{
              trailingIcon: 'text-faint ms-auto'
            }"
          />
        </UMenu>
      </template>
    </USidebar>

    <div class="flex-1 flex flex-col">
      <div class="h-(--ui-header-height) shrink-0 flex items-center px-4 border-b border-default">
        <UButton
          icon="i-lucide-panel-left"
          color="neutral"
          variant="ghost"
          aria-label="Toggle sidebar"
          @click="open = !open"
        />
      </div>

      <div class="flex-1 p-4">
        <Placeholder class="size-full" />
      </div>
    </div>
  </div>
</template>
