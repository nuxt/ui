<template>
  <UPopover open-on-hover :delay="200" :close-delay="150" arrow :content="{ side: 'top' }">
    <ULink to="#" class="text-sm font-medium">
      @hollis
    </ULink>

    <template #content="{ close }">
      <div class="flex flex-col gap-3 p-4 w-64">
        <UUser name="Hollis Grant" description="Engineering manager, platform team." :avatar="{ src: 'https://i.pravatar.cc/120?img=12' }" />

        <UButton label="Follow" size="sm" class="self-start" @click="close" />
      </div>
    </template>
  </UPopover>
</template>
