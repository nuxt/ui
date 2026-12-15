<script setup lang="ts">
import Example from '../components/Example.vue'
import { createPopoverController } from '@nuxt/ui/composables/createPopoverController'
import { PopoverTrigger, PopoverShortcut } from '@nuxt/ui/popover'

const open = ref(false)
const note = ref('')
const asked = ref<string>()

const members = [{ name: 'Hollis Grant', role: 'Owner' }, { name: 'Inès Moreau', role: 'Editor' }, { name: 'Kofi Mensah', role: 'Viewer' }]
const editor = createPopoverController<typeof members[number]>()
const result = ref<string>()

async function editFromCode(event: MouseEvent) {
  const { reason, returnValue } = await editor.open({ payload: members[2], anchor: event.currentTarget as HTMLElement })
  result.value = returnValue ?? reason
}

const point = ref({ x: 0, y: 0 })
const cursor = computed(() => ({ x: point.value.x, y: point.value.y }))
const pointerOpen = ref(false)

const input = useTemplateRef<{ inputRef: HTMLInputElement }>('input')
</script>

<template>
  <Example title="Sides" description="The content renders in the top layer, next to its trigger, with an arrow.">
    <UPopover arrow :content="{ side: 'top' }">
      <UButton label="Top" color="neutral" variant="outline" />
      <template #content>
        <div class="w-48 h-16" />
      </template>
    </UPopover>
    <UPopover arrow :content="{ side: 'right' }">
      <UButton label="Right" color="neutral" variant="outline" />
      <template #content>
        <div class="w-48 h-16" />
      </template>
    </UPopover>
    <UPopover arrow>
      <UButton label="Bottom" color="neutral" variant="outline" />
      <template #content>
        <div class="w-48 h-16" />
      </template>
    </UPopover>
    <UPopover arrow :content="{ side: 'left' }">
      <UButton label="Left" color="neutral" variant="outline" />
      <template #content>
        <div class="w-48 h-16" />
      </template>
    </UPopover>
  </Example>

  <Example title="Title, description and close" description="The title names the popover, the description describes it. close renders a button in the header.">
    <UPopover title="Share this document" description="Anyone with the link can view it." close :ui="{ content: 'w-72' }">
      <UButton label="Share" color="neutral" variant="outline" />
      <template #content="{ close }">
        <div class="flex gap-2 p-4">
          <UInput model-value="acme.app/d/q3-roadmap" read-only class="flex-1" />
          <UButton label="Copy" @click="close" />
        </div>
      </template>
    </UPopover>
  </Example>

  <Example title="Open on hover" description="open-on-hover keeps press, keyboard and touch. The pointer can cross the gap into the content.">
    <UPopover open-on-hover :delay="200" :close-delay="150" arrow>
      <UButton label="@kofi" color="neutral" variant="link" />
      <template #content="{ close }">
        <div class="p-4 w-56">
          <p class="text-sm font-semibold">
            Kofi Mensah
          </p>
          <p class="text-sm text-muted">
            Engineering manager.
          </p>
          <UButton label="Follow" size="sm" class="mt-2" @click="close" />
        </div>
      </template>
    </UPopover>
    <UPopover open-on-hover>
      <UCheckbox label="Accept terms" />
      <template #content>
        <p class="p-4 text-sm">
          Read the terms before continuing.
        </p>
      </template>
    </UPopover>
  </Example>

  <Example title="Modality" description="modal false (default) leaves the page usable, trap-focus keeps Tab inside, true also makes the page inert.">
    <UPopover v-for="modal in [false, 'trap-focus', true] as const" :key="String(modal)" :modal="modal" :title="`modal ${modal}`">
      <UButton :label="`modal ${modal}`" color="neutral" variant="outline" />
      <template #content>
        <div class="flex gap-2 p-4">
          <UInput placeholder="First" />
          <UInput placeholder="Second" />
        </div>
      </template>
    </UPopover>
  </Example>

  <Example title="Dismissible" description="Escape and outside presses keep it open while there is a note and report dismiss-attempt.">
    <UPopover :dismissible="note === ''" title="Add a note" close @dismiss-attempt="({ reason }) => asked = reason">
      <UButton label="Add note" color="neutral" variant="outline" />
      <template #content>
        <div class="p-4">
          <UTextarea v-model="note" placeholder="Type, then press Escape" />
        </div>
      </template>
    </UPopover>
    <span v-if="asked" class="text-sm text-muted">Kept open ({{ asked }})</span>
  </Example>

  <Example title="Controller" description="Triggers outside the popover share one controller, each with its payload. open() from code takes an anchor and resolves on close.">
    <div class="flex flex-col gap-2">
      <div v-for="member in members" :key="member.name" class="flex items-center gap-2 text-sm">
        <span class="w-32">{{ member.name }}</span>
        <PopoverTrigger
          :controller="editor"
          :payload="member"
          :disabled="member.role === 'Owner'"
          label="Edit"
          size="xs"
          color="neutral"
          variant="ghost"
        />
      </div>
      <div class="flex items-center gap-2">
        <UButton label="Edit from code" color="neutral" variant="outline" @click="editFromCode" />
        <span v-if="result" class="text-sm text-muted">{{ result }}</span>
      </div>
    </div>

    <UPopover :controller="editor" :content="{ align: 'end' }">
      <template #content="{ state, close }">
        <div class="p-4 flex flex-col gap-2 w-56">
          <p class="text-sm font-semibold">
            {{ state.payload?.name }}
          </p>
          <UButton label="Make editor" size="sm" @click="close('editor')" />
        </div>
      </template>
    </UPopover>
  </Example>

  <Example title="Anchor" description="content.anchor positions the popover against an element or a point.">
    <UInput ref="input" placeholder="Search files…" />
    <UPopover :content="{ anchor: input?.inputRef, align: 'start' }" title="Filters">
      <UButton icon="i-lucide-sliders-horizontal" aria-label="Filters" color="neutral" variant="outline" />
    </UPopover>

    <UPopover :open="pointerOpen" :content="{ anchor: cursor, side: 'top', sideOffset: 16, initialFocus: 'none' }">
      <div
        class="flex items-center justify-center rounded-md border border-dashed border-strong text-sm h-24 w-56"
        @pointerenter="pointerOpen = true"
        @pointerleave="pointerOpen = false"
        @pointermove="(event: PointerEvent) => point = { x: event.clientX, y: event.clientY }"
      >
        Follows the cursor
      </div>
      <template #content>
        <div class="p-2 text-sm">
          {{ point.x.toFixed(0) }} - {{ point.y.toFixed(0) }}
        </div>
      </template>
    </UPopover>
  </Example>

  <Example title="Shortcut" description="trigger.shortcut opens it from the keyboard, here with mod+i. PopoverShortcut shows the keys.">
    <UPopover :trigger="{ shortcut: 'mod+i' }" title="Invite people">
      <UButton label="Invite" color="neutral" variant="outline">
        <template #trailing>
          <UKbd>
            <PopoverShortcut />
          </UKbd>
        </template>
      </UButton>
    </UPopover>
  </Example>

  <Example title="Presentation, keepMounted and inline" description="A sheet from the bottom with presentation sheet. keepMounted keeps the closed content in the page. inline renders it in place, placed by your CSS.">
    <UPopover presentation="sheet" title="Sheet" close>
      <UButton label="sheet" color="neutral" variant="outline" />
    </UPopover>
    <UPopover :content="{ keepMounted: true }" title="Kept in the page">
      <UButton label="keepMounted" color="neutral" variant="outline" />
    </UPopover>
    <div class="relative">
      <UPopover :content="{ inline: true }" title="Inline" :ui="{ content: 'absolute bottom-full mb-2 w-48' }">
        <UButton label="inline" color="neutral" variant="outline" />
      </UPopover>
    </div>
  </Example>

  <Example title="Inside a dialog" description="A modal dialog makes the page inert. The popover opens above it, in the top layer, and stays usable.">
    <UDialog title="Dialog">
      <UButton label="Open dialog" color="neutral" variant="outline" />
      <template #body>
        <UPopover v-model:open="open" arrow title="Popover in a dialog">
          <UButton label="Popover in dialog" color="neutral" variant="outline" />
          <template #content="{ close }">
            <div class="p-4">
              <UButton label="Inside" @click="close" />
            </div>
          </template>
        </UPopover>
      </template>
    </UDialog>
  </Example>
</template>
