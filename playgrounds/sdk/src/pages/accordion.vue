<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'
import Example from '../components/Example.vue'

const items: AccordionItem[] = [{
  value: 'shipping',
  label: 'What are your shipping options?',
  icon: 'i-lucide-truck',
  content: 'We offer standard (5 to 7 days), express (2 to 3 days) and overnight shipping. Every order ships with tracking, and orders over $50 ship free.'
}, {
  value: 'returns',
  label: 'What is your return policy?',
  icon: 'i-lucide-undo-2',
  content: 'Return any unused item in its original packaging within 30 days. Refunds arrive within 5 to 7 business days.'
}, {
  value: 'support',
  label: 'How can I reach support?',
  icon: 'i-lucide-life-buoy',
  content: 'Write to us by email or chat, or call us. We answer within 24 hours on business days.'
}]

const disabledItems = items.map((item, index) => ({ ...item, disabled: index === 1 }))
const triggerDisabledItems = items.map((item, index) => ({ ...item, trigger: { disabled: index === 1 } }))

// Controlled: the Security item asks before it closes, with its own `onOpenChange`
const value = ref(['account'])
const settings: AccordionItem[] = [{
  value: 'account',
  label: 'Account',
  content: 'Your name, email address and profile photo.'
}, {
  value: 'security',
  label: 'Security',
  content: 'Your password, passkeys and two-factor authentication.',
  onOpenChange(open, details) {
    if (!open && !window.confirm('Close the security settings?')) {
      details.cancel()
    }
  }
}, {
  value: 'sessions',
  label: 'Sessions',
  content: 'Devices signed in to your account in the last 30 days.'
}]
const controlled = useTemplateRef('controlled')
const reason = ref('')

// Keep mounted: one panel keeps its draft
const draft = [{
  value: 'reply',
  label: 'Reply to this thread',
  slot: 'reply' as const,
  panel: { keepMounted: true }
}, {
  value: 'formatting',
  label: 'Formatting',
  content: 'Use **bold**, _italics_ and `code`. Links paste as previews.'
}] satisfies AccordionItem[]

// Find in page and deep links
const findable = [{
  value: 'returns',
  label: 'Returns',
  slot: 'returns' as const
}, {
  value: 'refunds',
  label: 'Refunds',
  slot: 'refunds' as const
}, {
  value: 'fruit',
  label: 'Which fruit do you stock?',
  content: 'Apples, pears, mangoes and, in summer, pineapple.'
}] satisfies AccordionItem[]

// Expand all, and scroll an item into view once its panel is open
const weeks: AccordionItem[] = [
  'Week 1: Foundations',
  'Week 2: Data and types',
  'Week 3: Control flow',
  'Week 4: Working with files',
  'Week 5: Final project'
].map((label, index) => ({
  value: `week-${index + 1}`,
  label,
  content: 'Set up your editor, meet the command line and write your first script. Then read and write files, parse CSV and JSON, and handle the errors that come with them.'
}))
const syllabus = useTemplateRef('syllabus')
let pressed: Element | null | undefined

function onOpenChange(open: boolean, details: { reason: string, event?: Event }) {
  pressed = open && details.reason === 'trigger-press' ? (details.event?.target as Element | undefined)?.closest('[data-slot="accordion-item"]') : null
}

function onOpenChangeComplete(open: boolean) {
  if (open && pressed) {
    pressed.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }
  pressed = null
}

// Nested
type Section = AccordionItem<{ topics?: AccordionItem[] }>
const sections: Section[] = [{
  value: 'profile',
  label: 'Profile',
  content: 'Your name, photo and the email address people see.'
}, {
  value: 'notifications',
  label: 'Notifications',
  topics: [{
    value: 'email',
    label: 'Email',
    content: 'A weekly digest, and mentions as they happen.'
  }, {
    value: 'push',
    label: 'Push',
    content: 'Direct messages and replies to your comments.'
  }]
}, {
  value: 'billing',
  label: 'Billing',
  topics: [{
    value: 'payment',
    label: 'Payment methods',
    content: 'A Visa card ending in 4242, used for every renewal.'
  }, {
    value: 'invoices',
    label: 'Invoices',
    content: 'Download a PDF of any invoice from the last two years.'
  }]
}]

// FAQ search
const faq = [{
  value: 'returns',
  label: 'What is your return policy?',
  content: 'Return any unused item within 30 days. Once it reaches us, your refund is on its way.'
}, {
  value: 'refunds',
  label: 'How long do refunds take?',
  content: 'Refunds reach your card within 5 to 7 business days after we receive the item.'
}, {
  value: 'shipping',
  label: 'Do you ship internationally?',
  content: 'We ship to 40 countries. Duties are included in the price at checkout.'
}, {
  value: 'tracking',
  label: 'How do I track my order?',
  content: 'Every shipping email has a tracking link. You\'ll also find it under Orders.'
}]
const query = ref('')
const found = ref<string[]>([])
const results = computed(() => {
  const search = query.value.trim().toLowerCase()
  return faq.filter(item => !search || item.label.toLowerCase().includes(search) || item.content.toLowerCase().includes(search))
})

watch(query, () => {
  found.value = query.value.trim() ? results.value.map(item => item.value) : []
})
</script>

<template>
  <Example title="Basic" description="One item is open at a time. Press the open one again to close it.">
    <UAccordion :items="items" :default-value="['shipping']" />
  </Example>

  <Example title="Multiple" description="Opening an item leaves the others as they are.">
    <UAccordion :items="items" multiple :default-value="['shipping', 'support']" />
  </Example>

  <Example title="Collapsible" description="With collapsible set to false, the open item stays open until another one replaces it.">
    <UAccordion :items="items" :collapsible="false" :default-value="['shipping']" />
  </Example>

  <Example title="Disabled" description="On one item, on one trigger only, then on the accordion. Disabled triggers stay in the tab order.">
    <UAccordion :items="disabledItems" />
    <UAccordion :items="triggerDisabledItems" />
    <UAccordion :items="items" disabled :default-value="['shipping']" />
    <fieldset disabled class="w-full">
      <UAccordion :items="items" />
    </fieldset>
  </Example>

  <Example title="Controlled" description="v-model, a controller from the template ref, and an item that refuses to close.">
    <UButton label="Review security" color="neutral" variant="outline" @click="controlled?.controller.open('security')" />
    <UButton label="Focus sessions" color="neutral" variant="outline" @click="controlled?.controller.focus('sessions')" />
    <span class="text-sm text-muted">{{ value }} {{ reason }}</span>
    <UAccordion
      ref="controlled"
      v-model="value"
      multiple
      :items="settings"
      @value-change="(_value, details) => reason = details.reason"
    />
  </Example>

  <Example title="Keep mounted" description="The reply keeps its draft while closed. The other panel unmounts.">
    <UAccordion :items="draft" :default-value="['reply']">
      <template #reply-body>
        <UTextarea placeholder="Write a reply…" class="w-full" />
      </template>
    </UAccordion>
  </Example>

  <Example title="Find in page" description="Search the page for “pineapple”, or follow a link to a paragraph in a closed panel.">
    <a href="#refund-timeline" class="text-sm underline">Jump to the refund timeline</a>
    <a href="#return-label" class="text-sm underline">Print a return label</a>
    <UAccordion :items="findable" hidden-until-found>
      <template #returns-body>
        <p>Return any unused item in its original packaging within 30 days.</p>
        <p id="return-label">
          To print a return label, open the order and choose Return. The label is free.
        </p>
      </template>
      <template #refunds-body>
        <p>Refunds go back to the card you paid with.</p>
        <p id="refund-timeline">
          Timeline: we inspect the item within 2 days of receiving it, and your bank shows the refund 5 to 7 business days later.
        </p>
      </template>
    </UAccordion>
  </Example>

  <Example title="Expand all" description="openAll and closeAll from the controller. An item opened by a press scrolls into view once its panel is open.">
    <UButton label="Expand all" color="neutral" variant="outline" @click="syllabus?.controller.openAll()" />
    <UButton label="Collapse all" color="neutral" variant="outline" @click="syllabus?.controller.closeAll()" />
    <div class="w-full h-64 overflow-y-auto rounded-md ring ring-default px-3.5">
      <UAccordion
        ref="syllabus"
        :items="weeks"
        multiple
        @open-change="onOpenChange"
        @open-change-complete="onOpenChangeComplete"
      />
    </div>
  </Example>

  <Example title="Nested" description="The inner headings are one level lower, with as.">
    <UAccordion :items="sections" :default-value="['notifications']">
      <template #body="{ item }">
        <UAccordion v-if="item.topics" :items="item.topics" multiple :as="{ header: 'h4' }" />
        <template v-else>
          {{ item.content }}
        </template>
      </template>
    </UAccordion>
  </Example>

  <Example title="FAQ search" description="A search field sets the value to the matching items.">
    <UInput v-model="query" type="search" placeholder="Search questions…" aria-label="Search questions" icon="i-lucide-search" />
    <UAccordion v-model="found" :items="results" multiple />
    <p v-if="!results.length" role="status" class="text-sm text-muted">
      No questions match “{{ query }}”.
    </p>
  </Example>

  <Example title="Slots" description="Each slot gets the item with its index, open and disabled.">
    <UAccordion :items="disabledItems" multiple>
      <template #leading="{ index }">
        <span class="text-muted tabular-nums" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
      </template>
      <template #trailing="{ open, disabled }">
        <span class="ms-auto text-xs text-muted" aria-hidden="true">{{ disabled ? 'Locked' : open ? 'Hide' : 'Show' }}</span>
      </template>
    </UAccordion>
  </Example>
</template>
