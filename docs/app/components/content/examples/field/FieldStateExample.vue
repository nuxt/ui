<template>
  <form class="flex flex-col gap-4 w-full max-w-sm" @submit.prevent>
    <UField label="Username" name="username">
      <UInput required pattern="[a-z0-9]+" placeholder="hollis" class="w-full" />

      <template #description="{ state }">
        <span v-if="state.valid" class="text-success">This username is free.</span>
        <span v-else>Lowercase letters and numbers.</span>
      </template>
    </UField>

    <UButton type="submit" label="Submit" class="self-start" />
  </form>
</template>
