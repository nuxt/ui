<script setup lang="ts">
const items = [
  {
    type: 'group' as const,
    label: 'Settings',
    items: [
      {
        label: 'Profile',
        icon: 'i-lucide-user'
      },
      {
        label: 'Billing',
        icon: 'i-lucide-credit-card',
        slot: 'billing' as const
      },
      {
        label: 'Notifications',
        icon: 'i-lucide-bell'
      },
      {
        label: 'Security',
        icon: 'i-lucide-lock'
      }
    ]
  },
  {
    type: 'group' as const,
    label: 'Users',
    items: [
      {
        label: 'Benjamin Canac',
        description: 'benjamincanac',
        slot: 'user' as const,
        to: 'https://github.com/benjamincanac',
        target: '_blank'
      },
      {
        label: 'Romain Hamel',
        description: 'romhml',
        slot: 'user' as const,
        to: 'https://github.com/romhml',
        target: '_blank'
      },
      {
        label: 'Sébastien Chopin',
        description: 'atinux',
        slot: 'user' as const,
        to: 'https://github.com/atinux',
        target: '_blank'
      },
      {
        label: 'Hugo Richard',
        description: 'HugoRCD',
        slot: 'user' as const,
        to: 'https://github.com/HugoRCD',
        target: '_blank'
      },
      {
        label: 'Sandro Circi',
        description: 'sandros94',
        slot: 'user' as const,
        to: 'https://github.com/sandros94',
        target: '_blank'
      },
      {
        label: 'Daniel Roe',
        description: 'danielroe',
        slot: 'user' as const,
        to: 'https://github.com/danielroe',
        target: '_blank'
      },
      {
        label: 'Jakub Michálek',
        description: 'J-Michalek',
        slot: 'user' as const,
        to: 'https://github.com/J-Michalek',
        target: '_blank'
      },
      {
        label: 'Eugen Istoc',
        description: 'genu',
        slot: 'user' as const,
        to: 'https://github.com/genu',
        target: '_blank'
      }
    ]
  }
]
</script>

<template>
  <UCommand :items="items" class="flex-1 h-80">
    <template #user-leading="{ item }">
      <UAvatar :src="`https://github.com/${item.description}.png`" size="3xs" loading="lazy" />
    </template>

    <template #billing-label="{ item }">
      <span class="font-medium text-primary">{{ item.label }}</span>

      <UBadge variant="subtle" size="sm">
        50% off
      </UBadge>
    </template>
  </UCommand>
</template>
