<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import { useRoute } from 'vue-router'
import Example from '../components/Example.vue'

const items = [{
  label: 'Account',
  icon: 'i-lucide-user',
  content: 'Manage your account.'
}, {
  label: 'Password',
  avatar: { src: 'https://github.com/benjamincanac.png' },
  content: 'Update your password.'
}, {
  label: 'Billing',
  icon: 'i-lucide-credit-card',
  badge: '3',
  content: 'See your invoices.'
}, {
  label: 'Team',
  icon: 'i-lucide-users',
  disabled: true,
  content: 'Invite your team.'
}] satisfies TabsItem[]

const variants = ['pill', 'link'] as const
const colors = ['primary', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const mail = [
  { label: 'Inbox', value: 'inbox', icon: 'i-lucide-mail', content: '3 unread messages.' },
  { label: 'Replies', value: 'replies', icon: 'i-lucide-reply', mirror: true, content: 'Wren replied to your message.' },
  { label: 'Sent', value: 'sent', icon: 'i-lucide-send', mirror: true, content: '12 messages sent this week.' }
] satisfies TabsItem[]

const ranges = ['Day', 'Week', 'Month', 'Year'].map(label => ({ label, content: `Visitors for the ${label.toLowerCase()}.` }))

const policies = [
  { label: 'Shipping', content: 'Orders leave our warehouse within two working days.' },
  { label: 'Returns', content: 'Opened electronics carry a restocking fee of 10 percent.' },
  { label: 'Warranty', content: 'Batteries are covered for one year from delivery.' }
]

const many = Array.from({ length: 24 }, (_, index) => ({ label: `Tab ${index + 1}`, value: `tab-${index + 1}`, content: `Panel ${index + 1}` }))

const value = ref<string | null>('inbox')
const tabs = useTemplateRef('tabs')
const scroller = useTemplateRef('scroller')
const locked = ref(false)
const log = ref<string[]>([])

const route = useRoute()

const pages = [
  { label: 'Overview', value: '#overview', href: '#overview', content: 'The launch is on track for Friday.' },
  { label: 'Activity', value: '#activity', href: '#activity', content: '3 pull requests merged this week.' },
  { label: 'Members', value: '#members', href: '#members', content: '5 people can edit this project.' }
]

const counted = [
  { label: 'Inbox', count: 12, content: '12 conversations.' },
  { label: 'Unread', count: 3, content: '3 unread conversations.', slot: 'unread' as const },
  { label: 'Archived', count: 0, content: 'Nothing archived yet.' }
] satisfies TabsItem<{ count: number }>[]

const draft = ref('')
</script>

<template>
  <Example title="Variants" description="pill and link, in primary and neutral.">
    <template v-for="variant in variants" :key="variant">
      <UTabs
        v-for="color in colors"
        :key="color"
        :items="items"
        :variant="variant"
        :color="color"
        default-value="1"
        aria-label="Settings"
        class="w-full"
      />
    </template>
  </Example>

  <Example title="Sizes" description="Without panels. Horizontal tabs are as tall as a Button of the same size.">
    <template v-for="variant in variants" :key="variant">
      <div v-for="size in sizes" :key="size" class="flex items-center gap-3 w-full">
        <UTabs
          :items="items"
          :variant="variant"
          :size="size"
          :panel="false"
          :aria-label="`Size ${size}`"
          class="flex-1"
        />
        <UButton :size="size" label="Button" color="neutral" variant="subtle" />
      </div>
    </template>
  </Example>

  <Example title="Vertical" description="Up and Down Arrow move between the tabs.">
    <UTabs
      v-for="variant in variants"
      :key="variant"
      :items="items"
      :variant="variant"
      orientation="vertical"
      aria-label="Settings"
      class="flex-1"
    />
  </Example>

  <Example title="Square" description="Icon only tabs, named by their label for assistive technologies.">
    <UTabs
      v-for="variant in variants"
      :key="variant"
      :items="mail"
      :variant="variant"
      square
      :panel="false"
      aria-label="Mail"
      :ui="{ label: 'sr-only' }"
    />
  </Example>

  <Example title="Icons" description="Icons render in TabsTabIcon, hidden from the accessible name. Reply and Send have mirror: they flip in right-to-left text.">
    <UTabs :items="mail" aria-label="Mail" class="w-96" />
  </Example>

  <Example title="Manual activation" description="Arrow keys move focus, Enter or Space selects.">
    <UTabs :items="ranges" activation="manual" aria-label="Range" class="w-96" />
  </Example>

  <Example title="Loop" description="With loop off, the arrow keys stop at both ends.">
    <UTabs :items="ranges" :loop="false" aria-label="Range" class="w-96" />
  </Example>

  <Example title="Follow hover" description="The indicator follows the tab under the pointer, then goes back to the selected one.">
    <UTabs
      v-for="variant in variants"
      :key="variant"
      :items="ranges"
      :variant="variant"
      :indicator="{ followHover: true }"
      :panel="false"
      aria-label="Range"
      class="w-96"
    />
  </Example>

  <Example title="Keep mounted" description="Write a draft, switch tab and come back. keep-mounted keeps every panel, an item can set its own.">
    <UTabs :items="[{ label: 'Reply', slot: 'reply' as const }, { label: 'Formatting', content: 'Use **bold** and _italics_.', keepMounted: false }]" keep-mounted aria-label="Comment" class="w-96">
      <template #reply>
        <textarea v-model="draft" rows="3" aria-label="Message" placeholder="Write a reply…" class="w-full rounded-md border border-default p-2 text-sm" />
      </template>
    </UTabs>
  </Example>

  <Example title="Find in page" description="Search the page for “restocking fee”: the Returns tab opens.">
    <UTabs :items="policies" hidden-until-found aria-label="Policies" class="w-96" />
  </Example>

  <Example title="Animation" description="Panels slide the way the selection moved, with data-starting-style, data-ending-style and data-activation-direction.">
    <UTabs
      :items="ranges"
      aria-label="Range"
      class="w-96"
      :ui="{
        root: 'grid overflow-hidden',
        panel: 'col-start-1 row-start-2 transition-[opacity,translate] duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 data-[activation-direction=right]:data-starting-style:translate-x-4 data-[activation-direction=right]:data-ending-style:-translate-x-4 data-[activation-direction=left]:data-starting-style:-translate-x-4 data-[activation-direction=left]:data-ending-style:translate-x-4'
      }"
    />
  </Example>

  <Example title="Controlled" description="v-model, the exposed controller, and @value-change with its reason. Lock cancels every change.">
    <div class="flex flex-col gap-3 w-96">
      <div class="flex items-center gap-2">
        <UButton label="Show Sent" color="neutral" variant="outline" @click="tabs?.controller.select('sent')" />
        <UButton label="Focus" color="neutral" variant="outline" @click="tabs?.controller.focus()" />
        <UButton label="Select nothing" color="neutral" variant="outline" @click="value = null" />
        <UButton :label="locked ? 'Unlock' : 'Lock'" color="neutral" variant="subtle" @click="locked = !locked" />
      </div>
      <UTabs
        ref="tabs"
        v-model="value"
        :items="mail"
        aria-label="Mail"
        @value-change="(next, details) => { locked && details.cancel(); log.unshift(`${next} (${details.reason}${locked ? ', canceled' : ''})`) }"
      />
      <p class="text-sm text-muted">
        value: {{ value ?? 'null' }}
      </p>
      <ol aria-label="Events" class="text-xs text-muted font-mono h-16 overflow-y-auto">
        <li v-for="(line, index) in log" :key="index">
          {{ line }}
        </li>
      </ol>
    </div>
  </Example>

  <Example title="Links" description="Items with to or href render as links and keep their tab role. The value follows the route, modified clicks are left to the browser.">
    <UTabs :model-value="route.hash || '#overview'" :items="pages" variant="link" aria-label="Project" class="w-96" />
  </Example>

  <Example title="Scroll into view" description="Selecting a tab from outside scrolls it into view inside the list.">
    <div class="flex flex-col gap-3 w-96">
      <div class="flex items-center gap-2">
        <UButton label="Select the last tab" color="neutral" variant="outline" @click="scroller?.controller.select('tab-24')" />
        <UButton label="Select the first tab" color="neutral" variant="outline" @click="scroller?.controller.select('tab-1')" />
      </div>
      <UTabs ref="scroller" :items="many" variant="link" aria-label="Many" :ui="{ list: 'overflow-x-auto', tab: 'shrink-0' }" />
    </div>
  </Example>

  <Example title="Slots" description="leading, default and trailing get selected. A custom field typed with TabsItem<{ count: number }>, a custom slot for one panel, list-leading and list-trailing.">
    <UTabs :items="counted" aria-label="Mail" class="w-full">
      <template #list-leading>
        <span class="flex items-center px-2 text-xs text-muted">Mail</span>
      </template>
      <template #leading="{ selected }">
        <UIcon :name="selected ? 'i-lucide-folder-open' : 'i-lucide-folder'" class="size-4 shrink-0" />
      </template>
      <template #trailing="{ item }">
        <UBadge v-if="item.count > 0" :label="item.count" size="sm" color="neutral" variant="subtle" />
      </template>
      <template #panel="{ item }">
        <span class="text-muted">{{ item.content }}</span>
      </template>
      <template #unread="{ item }">
        <span class="text-primary">Custom slot: {{ item.content }}</span>
      </template>
      <template #list-trailing>
        <span class="flex items-center px-2 text-xs text-muted">End</span>
      </template>
    </UTabs>
  </Example>

  <Example title="As" description="The root renders as a section.">
    <UTabs as="section" :items="ranges" aria-label="Range" class="w-96" />
  </Example>
</template>
