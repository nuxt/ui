<script setup lang="ts">
const appConfig = useAppConfig()

const { data: page } = await useAsyncData('community', () => queryCollection('community').first())
if (!page.value) {
  throw createError({ status: 404, statusText: 'Page not found', fatal: true })
}

useSeoMeta({
  titleTemplate: '%s - Nuxt UI',
  title: page.value.title,
  description: page.value.description,
  ogTitle: `${page.value.title} - Nuxt UI`,
  ogDescription: page.value.description
})

useCanonical()

if (import.meta.server) {
  defineOgImage('Docs.takumi', {
    title: page.value.title,
    description: page.value.description
  })
}
</script>

<template>
  <UMain v-if="page">
    <PageHero v-bind="page.hero" />

    <UContainer>
      <UPage>
        <UPageBody class="space-y-0">
          <PageSectionHeading title="Projects and integrations">
            <UButton
              to="https://github.com/nuxt/ui/edit/v5/docs/content/community.yml"
              target="_blank"
              label="Submit yours"
              color="neutral"
              variant="link"
              size="xs"
              class="font-mono text-faint tracking-wide text-[13px]"
              :trailing-icon="appConfig.ui.icons.plus"
            />
          </PageSectionHeading>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <UPageCard
              v-for="item in page.items"
              :key="item.label"
              :to="item.to"
              target="_blank"
              :title="item.label"
              :description="item.description"
              :ui="{ container: 'p-5 sm:p-5', description: 'text-sm' }"
            >
              <template #leading>
                <UAvatar
                  v-bind="item.avatar"
                  :alt="`${item.label} logo`"
                  size="lg"
                  loading="lazy"
                  class="rounded-xl bg-soft"
                />
              </template>

              <template v-if="item.user" #footer>
                <UUser
                  :name="item.user.name"
                  :avatar="item.user.avatar"
                  size="xs"
                  class="rounded-full border border-default ps-1 pe-3 py-1"
                />
              </template>
            </UPageCard>
          </div>
        </UPageBody>
      </UPage>
    </UContainer>
  </UMain>
</template>
