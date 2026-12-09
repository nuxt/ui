<template>
  <p class="text-sm text-muted">
    Reviewed by
    <UHoverCard to="#" class="font-medium text-strong">
      @hollis

      <template #content>
        <div class="flex flex-col gap-3 p-4 w-72">
          <UUser name="Hollis Grant" description="@hollis" :avatar="{ src: 'https://i.pravatar.cc/120?img=12', loading: 'lazy' }" />

          <p class="text-sm text-muted">
            Design engineer on the payments team. Writes about forms and motion.
          </p>

          <p class="text-xs text-faint">
            Joined March 2021
          </p>
        </div>
      </template>
    </UHoverCard>
    two days ago.
  </p>
</template>
