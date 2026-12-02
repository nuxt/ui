<script setup lang="ts">
import Example from '../components/Example.vue'

const open = ref(false)
</script>

<template>
  <Example title="Sides" description="With arrow and kbds, which give the trigger its aria-keyshortcuts.">
    <UTooltip text="Top" :kbds="['meta', 'T']" :content="{ side: 'top' }" arrow>
      <UButton label="Top" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Right" :kbds="['meta', 'R']" :content="{ side: 'right' }" arrow>
      <UButton label="Right" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Bottom" :kbds="['meta', 'B']" arrow>
      <UButton label="Bottom" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Left" :kbds="['meta', 'L']" :content="{ side: 'left' }" arrow>
      <UButton label="Left" color="neutral" variant="outline" />
    </UTooltip>
  </Example>

  <Example title="Group" description="No provider: once one tooltip is open, the next one opens at once.">
    <UTooltip text="Bold">
      <UButton icon="i-lucide-bold" color="neutral" variant="ghost" />
    </UTooltip>
    <UTooltip text="Italic">
      <UButton icon="i-lucide-italic" color="neutral" variant="ghost" />
    </UTooltip>
    <UTooltip text="Underline">
      <UButton icon="i-lucide-underline" color="neutral" variant="ghost" />
    </UTooltip>
    <UTooltip text="Strikethrough">
      <UButton icon="i-lucide-strikethrough" color="neutral" variant="ghost" />
    </UTooltip>
  </Example>

  <Example title="Delays" description="delay before it opens, 600ms by default, and close-delay before it closes.">
    <UTooltip text="No delay" :delay="0">
      <UButton label="delay 0" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="After 1.5 seconds" :delay="1500">
      <UButton label="delay 1500" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Stays for a second" :delay="0" :close-delay="1000">
      <UButton label="close-delay 1000" color="neutral" variant="outline" />
    </UTooltip>
  </Example>

  <Example title="Press" description="toggleable opens on press for touch screens. close-on-press set to false keeps it open when the trigger is pressed.">
    <UTooltip text="Pressed open" toggleable>
      <UButton label="Toggleable" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Still here" :close-on-press="false">
      <UButton label="Stays open on press" color="neutral" variant="outline" />
    </UTooltip>
  </Example>

  <Example title="Type" description="An icon button is named by its tooltip. With a label of its own, the tooltip describes it.">
    <UTooltip text="Settings">
      <UButton icon="i-lucide-settings" color="neutral" variant="outline" />
    </UTooltip>
    <UTooltip text="Removes the file for everyone" type="description">
      <UButton label="Delete" color="error" variant="subtle" />
    </UTooltip>
  </Example>

  <Example title="Controlled" description="v-model:open from outside the trigger.">
    <UTooltip v-model:open="open" text="Controlled">
      <UButton label="Trigger" color="neutral" variant="outline" />
    </UTooltip>
    <UButton :label="open ? 'Close' : 'Open'" color="neutral" variant="subtle" @click="open = !open" />
  </Example>

  <Example title="Disabled" description="The tooltip never opens, the trigger keeps working.">
    <UTooltip text="Never shown" disabled>
      <UButton label="Disabled tooltip" color="neutral" variant="outline" />
    </UTooltip>
  </Example>

  <Example title="Triggers" description="A bare text gets a span, any other element is the trigger itself.">
    <UTooltip text="A span was added">
      Plain text
    </UTooltip>
    <UTooltip text="On a link">
      <a href="#" class="text-sm underline">A link</a>
    </UTooltip>
  </Example>

  <Example title="Content slot">
    <UTooltip :content="{ side: 'right' }" arrow>
      <UButton label="Custom content" color="neutral" variant="outline" />

      <template #content>
        <span class="flex items-center gap-1.5">
          <UIcon name="i-lucide-rocket" class="size-4" />
          Anything goes here
        </span>
      </template>
    </UTooltip>
  </Example>
</template>
