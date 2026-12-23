<script setup lang="ts">
import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from '@nuxt/ui/card'
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader class="flex items-start gap-3">
      <div class="flex-1">
        <CardTitle as="h3">
          Team members
        </CardTitle>
        <CardDescription>
          Invite people to work on this project.
        </CardDescription>
      </div>

      <UButton icon="i-lucide-user-plus" color="neutral" variant="ghost" size="sm" aria-label="Invite" />
    </CardHeader>

    <CardBody class="text-sm text-muted">
      3 members, 2 pending invitations.
    </CardBody>

    <CardFooter class="flex justify-end">
      <UButton label="Manage" color="neutral" variant="outline" size="sm" />
    </CardFooter>
  </Card>
</template>
