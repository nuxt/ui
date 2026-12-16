<script setup lang="ts">
const open = ref(false)
const openCustomAnchor = ref(false)
const loading = ref(false)
const search = useTemplateRef<{ inputRef: HTMLInputElement }>('search')

function send() {
  loading.value = true

  setTimeout(() => {
    loading.value = false
    open.value = false
  }, 1000)
}
</script>

<template>
  <Navbar />

  <div class="text-center min-h-0">
    <div>
      <UPopover arrow :content="{ side: 'top' }">
        <UButton label="Click me top" color="neutral" variant="outline" />

        <template #content="{ close }">
          <div class="flex justify-center gap-2 p-4 w-48">
            <UButton label="Close" color="neutral" @click="close" />
          </div>
        </template>
      </UPopover>

      <div class="flex items-center gap-2 my-2">
        <UPopover arrow :content="{ side: 'left' }">
          <UButton label="Click me left" color="neutral" variant="outline" />

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UPopover>

        <UPopover arrow :content="{ side: 'right' }">
          <UButton label="Click me right" color="neutral" variant="outline" />

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UPopover>
      </div>

      <UPopover v-model:open="open" arrow>
        <UButton label="Click me bottom" color="neutral" variant="outline" />

        <template #content>
          <div class="flex justify-center gap-2 p-4 w-48">
            <UButton label="Close" color="neutral" @click="open = false" />
            <UButton label="Send" color="neutral" trailing-icon="i-lucide-send-horizontal" :loading="loading" @click="send" />
          </div>
        </template>
      </UPopover>

      <div class="mt-8 relative">
        <UInput ref="search" placeholder="Search" class="w-56" @focus="openCustomAnchor = true" />

        <UPopover
          v-model:open="openCustomAnchor"
          :dismissible="false"
          :content="{ anchor: search?.inputRef, initialFocus: 'none' }"
        >
          <template #content>
            <Placeholder class="size-48 m-4 inline-flex" />
          </template>
        </UPopover>
      </div>
    </div>

    <div class="mt-24">
      <div class="flex flex-col gap-2 mb-4">
        <UPopover open-on-hover>
          <UCheckbox label="Accept terms" />

          <template #content>
            <p class="p-4">
              Read the terms before continuing.
            </p>
          </template>
        </UPopover>

        <UPopover open-on-hover>
          <USwitch label="Email notifications" />

          <template #content>
            <p class="p-4">
              Receive occasional product updates.
            </p>
          </template>
        </UPopover>
      </div>

      <UPopover open-on-hover arrow :content="{ side: 'top' }">
        <UButton label="Hover me top" color="neutral" variant="outline" />

        <template #content>
          <div class="w-48 h-16" />
        </template>
      </UPopover>

      <div class="flex items-center gap-2 my-2">
        <UPopover open-on-hover arrow :content="{ side: 'left' }">
          <UButton label="Hover me left" color="neutral" variant="outline" />

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UPopover>

        <UPopover open-on-hover arrow :content="{ side: 'right' }">
          <UButton label="Hover me right" color="neutral" variant="outline" />

          <template #content>
            <div class="w-48 h-16" />
          </template>
        </UPopover>
      </div>

      <UPopover open-on-hover arrow>
        <UButton label="Hover me bottom" color="neutral" variant="outline" />

        <template #content>
          <div class="w-48 h-16" />
        </template>
      </UPopover>
    </div>

    <div class="mt-24 flex justify-center gap-2">
      <UPopover title="Share this document" description="Anyone with the link can view it." close>
        <UButton label="With title" color="neutral" variant="outline" />

        <template #content="{ close }">
          <div class="flex gap-2 p-4">
            <UInput model-value="acme.app/d/q3-roadmap" read-only />
            <UButton label="Copy" @click="close" />
          </div>
        </template>
      </UPopover>

      <UDialog title="Dialog">
        <UButton label="Open dialog" color="neutral" variant="outline" />

        <template #body>
          <UPopover arrow>
            <UButton label="Popover in dialog" color="neutral" variant="outline" />

            <template #content="{ close }">
              <div class="flex gap-2 p-4 w-48">
                <UButton label="Inside" color="neutral" @click="close" />
              </div>
            </template>
          </UPopover>
        </template>
      </UDialog>
    </div>
  </div>
</template>
