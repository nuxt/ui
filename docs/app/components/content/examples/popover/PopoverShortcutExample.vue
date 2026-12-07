<template>
  <UPopover title="Invite people" description="They'll get an email with a link." :trigger="{ shortcut: 'mod+i' }" :ui="{ content: 'w-72' }">
    <UButton label="Invite" icon="i-lucide-user-plus" color="neutral" variant="subtle">
      <template #trailing>
        <UKbd value="meta" />
        <UKbd value="I" />
      </template>
    </UButton>

    <template #content>
      <div class="p-4">
        <UInput placeholder="name@example.com" type="email" class="w-full" />
      </div>
    </template>
  </UPopover>
</template>
