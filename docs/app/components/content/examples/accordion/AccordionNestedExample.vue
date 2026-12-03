<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const items: AccordionItem<{ topics?: AccordionItem[] }>[] = [
  {
    value: 'profile',
    label: 'Profile',
    content: 'Your name, photo and the email address people see.'
  },
  {
    value: 'notifications',
    label: 'Notifications',
    topics: [
      {
        value: 'email',
        label: 'Email',
        content: 'A weekly digest, and mentions as they happen.'
      },
      {
        value: 'push',
        label: 'Push',
        content: 'Direct messages and replies to your comments.'
      }
    ]
  },
  {
    value: 'billing',
    label: 'Billing',
    topics: [
      {
        value: 'payment',
        label: 'Payment methods',
        content: 'A Visa card ending in 4242, used for every renewal.'
      },
      {
        value: 'invoices',
        label: 'Invoices',
        content: 'Download a PDF of any invoice from the last two years.'
      }
    ]
  }
]
</script>

<template>
  <UAccordion :items="items" :default-value="['notifications']">
    <template #body="{ item }">
      <UAccordion
        v-if="item.topics"
        multiple
        :items="item.topics"
        :as="{ header: 'h4' }"
        class="ps-4"
      />
      <template v-else>
        {{ item.content }}
      </template>
    </template>
  </UAccordion>
</template>
