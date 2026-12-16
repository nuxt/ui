<script setup lang="ts">
import { Resizable, ResizablePanel, ResizableHandle } from '@nuxt/ui/resizable'

const card = 'flex items-center justify-center bg-tint border border-default rounded-xl text-muted font-medium tabular-nums'
</script>

<template>
  <div class="w-full h-96">
    <Resizable>
      <ResizablePanel v-slot="{ state }" :default-size="35" :min-size="20" collapsible :class="card">
        {{ state.collapsed ? 'Collapsed' : `Files ${Math.round(state.size)}%` }}
      </ResizablePanel>

      <ResizableHandle aria-label="Resize files" />

      <ResizablePanel :min-size="30">
        <Resizable orientation="vertical">
          <ResizablePanel :default-size="60" :class="card">
            Editor
          </ResizablePanel>

          <ResizableHandle aria-label="Resize terminal" />

          <ResizablePanel :class="card">
            Terminal
          </ResizablePanel>
        </Resizable>
      </ResizablePanel>
    </Resizable>
  </div>
</template>
