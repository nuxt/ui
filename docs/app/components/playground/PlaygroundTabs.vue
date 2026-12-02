<script setup lang="ts">
const studioIcons = useStudioIcons()

const items = computed(() => [
  {
    label: 'Account',
    icon: studioIcons.user,
    slot: 'account'
  },
  {
    label: 'Password',
    icon: studioIcons.lock,
    slot: 'password'
  }
])

const state = reactive({
  name: 'Benjamin Canac',
  username: 'benjamincanac',
  currentPassword: '',
  newPassword: ''
})
</script>

<template>
  <div class="p-4">
    <UTabs :items="items" class="w-full">
      <template #account>
        <UForm :state="state" class="flex flex-col gap-4">
          <UField label="Name" name="name">
            <UInput v-model="state.name" class="w-full" />
          </UField>
          <UField label="Username" name="username">
            <UInput v-model="state.username" class="w-full" />
          </UField>
        </UForm>
      </template>

      <template #password>
        <UForm :state="state" class="flex flex-col gap-4">
          <UField label="Current Password" name="current" required>
            <UInput v-model="state.currentPassword" type="password" required class="w-full" />
          </UField>
          <UField label="New Password" name="new" required>
            <UInput v-model="state.newPassword" type="password" required class="w-full" />
          </UField>
        </UForm>
      </template>
    </UTabs>
  </div>
</template>
