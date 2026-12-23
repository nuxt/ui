<template>
  <UToggle color="neutral" variant="outline" active-color="error" active-variant="soft">
    <template #leading="{ pressed }">
      <UIcon :name="pressed ? 'i-lucide-heart-off' : 'i-lucide-heart'" class="size-5" />
    </template>

    <template #default="{ pressed }">
      {{ pressed ? 'Unfollow' : 'Follow' }}
    </template>
  </UToggle>
</template>
