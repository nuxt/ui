<script setup lang="ts">
import { vMaska } from 'maska/vue'

type PhoneCode = {
  name: string
  code: string
  emoji: string
  dialCode: string
  mask: string
}

const phone = ref('')
const countryCode = ref('US')

const { data: phoneCodes, status, execute } = await useLazyFetch<PhoneCode[]>('/api/phone-codes.json', {
  key: 'api-phone-codes',
  immediate: false
})

const items = computed(() => (phoneCodes.value ?? []).map(code => ({ ...code, value: code.code, label: code.name, keywords: [code.code, code.dialCode] })))

const country = computed(() => phoneCodes.value?.find(c => c.code === countryCode.value))
const dialCode = computed(() => country.value?.dialCode || '+1')
const mask = computed(() => country.value?.mask || '(###) ###-####')

function onOpen() {
  if (!phoneCodes.value?.length) {
    execute()
  }
}

watch(countryCode, () => {
  phone.value = ''
})
</script>

<template>
  <UButtonGroup>
    <USelect
      v-model="countryCode"
      :items="items"
      :input="{
        placeholder: 'Search country...',
        icon: 'i-lucide-search'
      }"
      :status="status === 'pending' ? 'loading' : 'idle'"
      :content="{ align: 'start' }"
      :ui="{
        content: 'w-48',
        trailingIcon: 'size-4'
      }"
      trailing-icon="i-lucide-chevrons-up-down"
      aria-label="Country code"
      @update:open="onOpen"
    >
      <span class="size-(--ui-control-icon-size) flex items-center text-lg">
        {{ country?.emoji || '\u{1F1FA}\u{1F1F8}' }}
      </span>

      <template #item-leading="{ item }">
        <span class="size-(--ui-control-icon-size) flex items-center text-lg">
          {{ item.emoji }}
        </span>
      </template>

      <template #item-label="{ item }">
        {{ item.name }} ({{ item.dialCode }})
      </template>
    </USelect>

    <UInput
      v-model="phone"
      v-maska="mask"
      :placeholder="mask.replaceAll('#', '_')"
      :ui="{ leading: 'text-muted' }"
      aria-label="Phone number"
    >
      <template #leading>
        {{ dialCode }}
      </template>
    </UInput>
  </UButtonGroup>
</template>
