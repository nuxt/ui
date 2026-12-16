<template>
  <UAvatar src="https://ui.nuxt.com/avatar-not-found.png" alt="Benjamin Canac" size="lg">
    <template #default="{ loadingStatus }">
      <UIcon :name="loadingStatus === 'error' ? 'i-lucide-image-off' : 'i-lucide-loader-circle'" :class="loadingStatus === 'error' ? '' : 'animate-spin'" />
    </template>
  </UAvatar>
</template>
