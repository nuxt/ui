<script setup lang="ts">
const files = ['Quarterly report, final revised version for the board.pdf', 'Notes.txt', 'Design review recording, October 2nd.mp4']

const names = new Map<string, HTMLElement>()

function fits(file: string) {
  const span = names.get(file)
  return !!span && span.scrollWidth <= span.clientWidth
}
</script>

<template>
  <ul class="w-48 flex flex-col gap-1">
    <li v-for="file in files" :key="file">
      <UTooltip :text="file" type="label" @open-change="(open, details) => open && fits(file) && details.cancel()">
        <UButton color="neutral" variant="ghost" icon="i-lucide-file" class="w-full">
          <span :ref="(el) => el && names.set(file, el as HTMLElement)" class="truncate">{{ file }}</span>
        </UButton>
      </UTooltip>
    </li>
  </ul>
</template>
