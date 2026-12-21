<script setup lang="ts">
import type { NavigationMenuItem, TabsItem } from '@nuxt/ui'
import { createReusableTemplate, useMediaQuery } from '@vueuse/core'

const [DefineMailTemplate, ReuseMailTemplate] = createReusableTemplate()

// Same breakpoint as the Sidebar
const isDesktop = useMediaQuery('(min-width: 1024px)', { ssrWidth: 1024 })

// Below the breakpoint `open` is the menu, so only the desktop state is kept
const collapsed = useCookie('sidebar-collapsed', { default: () => false })
const open = ref(!collapsed.value)

watch(open, (value) => {
  if (isDesktop.value) {
    collapsed.value = !value
  }
})

const items: NavigationMenuItem[] = [{
  label: 'Home',
  icon: 'i-lucide-house'
}, {
  label: 'Inbox',
  icon: 'i-lucide-inbox',
  badge: '4',
  active: true
}, {
  label: 'Contacts',
  icon: 'i-lucide-users'
}]

const tabs: TabsItem[] = [{
  label: 'All',
  value: 'all'
}, {
  label: 'Unread',
  value: 'unread'
}]
const tab = ref('all')

const mails = [{
  id: 1,
  from: 'Alex Smith',
  subject: 'Meeting schedule',
  body: 'Can we move our meeting to Thursday afternoon? Something came up on Wednesday.',
  date: '10:24',
  unread: true
}, {
  id: 2,
  from: 'Jordan Brown',
  subject: 'Project update',
  body: 'The new release is ready for review. Let me know what you think before Friday.',
  date: '09:12',
  unread: true
}, {
  id: 3,
  from: 'Taylor Green',
  subject: 'Lunch plans',
  body: 'There is a new place around the corner, want to try it tomorrow?',
  date: 'Yesterday',
  unread: false
}]

const filteredMails = computed(() => tab.value === 'unread' ? mails.filter(mail => mail.unread) : mails)

const selectedMail = ref<typeof mails[number]>()
const isMailOpen = computed({
  get: () => !!selectedMail.value,
  set: (value: boolean) => {
    if (!value) {
      selectedMail.value = undefined
    }
  }
})
</script>

<template>
  <DefineMailTemplate>
    <div class="flex flex-col flex-1 min-w-0 min-h-0">
      <UNavbar :title="selectedMail?.subject" :toggle="false">
        <template #end>
          <UButton
            icon="i-lucide-x"
            color="neutral"
            variant="ghost"
            aria-label="Close mail"
            @click="selectedMail = undefined"
          />
        </template>
      </UNavbar>

      <div class="flex-1 overflow-y-auto overscroll-none p-(--ui-gutter) text-sm">
        <p class="font-semibold text-strong">
          {{ selectedMail?.from }}
        </p>

        <p class="mt-4 text-muted">
          {{ selectedMail?.body }}
        </p>
      </div>
    </div>
  </DefineMailTemplate>

  <div class="flex flex-1">
    <USidebar v-model:open="open" collapsible="icon" :ui="{ container: 'h-full' }">
      <template #default="{ state }">
        <UNavigationMenu :collapsed="state === 'collapsed'" :items="items" orientation="vertical" />
      </template>
    </USidebar>

    <USidebarInset>
      <div class="flex flex-1 min-h-0">
        <div class="flex flex-col w-full lg:w-80 shrink-0 lg:border-e lg:border-default">
          <UNavbar v-model:open="open" title="Inbox">
            <template #trailing>
              <UBadge :label="filteredMails.length" variant="subtle" />
            </template>
          </UNavbar>

          <div class="shrink-0 flex items-center gap-1.5 px-(--ui-gutter) py-2 border-b border-default">
            <UTabs
              v-model="tab"
              :items="tabs"
              :content="false"
              size="xs"
            />
          </div>

          <div class="flex-1 overflow-y-auto overscroll-none divide-y divide-default">
            <button
              v-for="mail in filteredMails"
              :key="mail.id"
              type="button"
              class="w-full px-(--ui-gutter) py-3 text-start text-sm hover:bg-soft"
              :class="selectedMail?.id === mail.id && 'bg-soft'"
              @click="selectedMail = mail"
            >
              <span class="flex items-center justify-between gap-2" :class="mail.unread ? 'font-semibold text-strong' : 'text-default'">
                {{ mail.from }}

                <span class="text-xs font-normal text-muted">{{ mail.date }}</span>
              </span>

              <span class="block truncate text-muted">{{ mail.subject }}</span>
            </button>
          </div>
        </div>

        <ReuseMailTemplate v-if="isDesktop && selectedMail" />

        <div v-else class="hidden lg:flex flex-1 items-center justify-center">
          <UIcon name="i-lucide-inbox" class="size-24 text-faint" />
        </div>
      </div>
    </USidebarInset>

    <USlideover v-if="!isDesktop" v-model:open="isMailOpen">
      <template #content>
        <ReuseMailTemplate />
      </template>
    </USlideover>
  </div>
</template>
