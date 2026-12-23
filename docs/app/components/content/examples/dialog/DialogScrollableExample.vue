<script setup lang="ts">
const toast = useToast()

const paragraphs = [
  'These terms govern your use of the service. By creating an account, you agree to them and to the privacy policy that explains how we handle your data.',
  'You are responsible for the content you upload and for keeping your password safe. Tell us right away if you think someone else has used your account.',
  'We may change the service, and these terms, as the product grows. When a change affects you, we will let you know by email at least 30 days before it takes effect.',
  'You can stop using the service at any time. We keep your data for 30 days after you close your account, so you can export it, and then delete it.',
  'The service is provided as is. To the extent the law allows, we are not liable for indirect damages, lost profits or lost data.',
  'If you have questions about these terms, write to us. We read every message and reply within two working days.'
]

function onOpenChange(open: boolean, details: { returnValue?: string }) {
  if (!open) {
    toast.add({ title: details.returnValue === 'accept' ? 'Terms accepted' : 'Terms declined' })
  }
}
</script>

<template>
  <UDialog
    title="Terms of service"
    description="Please read before you continue."
    :content="{ initialFocus: 'content' }"
    :ui="{ content: 'max-h-96 sm:max-h-96', body: 'flex flex-col gap-3 text-sm text-muted', footer: 'justify-end' }"
    @open-change="onOpenChange"
  >
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <p v-for="paragraph in paragraphs" :key="paragraph">
        {{ paragraph }}
      </p>
    </template>

    <template #footer="{ close }">
      <UButton label="Decline" color="neutral" variant="outline" @click="close" />
      <UButton label="Accept" color="neutral" @click="close('accept')" />
    </template>
  </UDialog>
</template>
