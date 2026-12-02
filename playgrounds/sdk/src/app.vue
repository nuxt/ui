<script setup lang="ts">
import { pages, soon } from './pages'
import { toaster } from './toaster'

const dir = ref<'ltr' | 'rtl'>('ltr')

provideLocale(undefined, { dir })
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-default bg-default">
    <nav aria-label="Components" class="flex items-center gap-1 h-12 px-4 text-sm overflow-x-auto">
      <RouterLink
        v-for="page in pages"
        :key="page.to"
        :to="page.to"
        class="px-2.5 py-1 rounded-md text-muted hover:text-default"
        active-class="bg-soft text-strong"
      >
        {{ page.label }}
      </RouterLink>

      <span v-for="label in soon" :key="label" class="px-2.5 py-1 text-faint" title="Port in progress">
        {{ label }}
      </span>

      <div class="flex items-center gap-1.5 ms-auto">
        <UButton
          :label="dir.toUpperCase()"
          color="neutral"
          variant="ghost"
          aria-label="Toggle the writing direction"
          @click="dir = dir === 'ltr' ? 'rtl' : 'ltr'"
        />
        <UColorModeButton />
      </div>
    </nav>
  </header>

  <main class="flex flex-col gap-10 max-w-4xl mx-auto px-4 py-8">
    <RouterView />
  </main>

  <UToaster v-bind="toaster" />
</template>
