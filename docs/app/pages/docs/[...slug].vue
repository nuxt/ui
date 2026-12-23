<script setup lang="ts">
import { kebabCase } from 'scule'
import type { ContentNavigationItem } from '@nuxt/content'

const isDev = import.meta.dev

const route = useRoute()
const { framework } = useFrameworks()

definePageMeta({
  layout: 'docs'
})

const { data: page } = await useAsyncData(kebabCase(route.path), () => queryCollection('docs').path(route.path).first())
if (!page.value) {
  throw createError({ status: 404, statusText: 'Page not found', fatal: true })
}

// A page that is only a link in the sidebar, like Figma. The route rule sends
// full requests along, this catches client side navigations to it.
const externalTo = (page.value as { to?: string }).to
if (externalTo) {
  await navigateTo(externalTo, { external: true, replace: true })
}

// Update the framework if the page has different one
watch(page, () => {
  if (page.value?.framework && page.value?.framework !== framework.value) {
    framework.value = page.value?.framework as string
  }
}, { immediate: true })

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

const { findSurround, findBreadcrumb } = useNavigation(navigation!)

const breadcrumb = computed(() => findBreadcrumb(page.value?.path as string))

// The surround links are framework-specific. Prerendered pages bake in the page's
// framework (or the `nuxt` default), but `useFrameworks` reads the real cookie on the
// client, so keep using the prerendered value through hydration to avoid a mismatch,
// then switch to the actual framework once mounted.
const hydrated = ref(false)
onMounted(() => {
  hydrated.value = true
})

const surround = computed(() => findSurround(
  page.value?.path as string,
  hydrated.value ? framework.value : ((page.value?.framework as string) || 'nuxt')
))

if (!import.meta.prerender) {
  // Redirect to the correct framework version if the page is not the current framework
  watch(framework, () => {
    const route = useRoute()

    if (page.value?.path === route.path && page.value?.framework && page.value?.framework !== framework.value) {
      if (route.path.endsWith(`/${page.value?.framework}`)) {
        navigateTo(`${route.path.split('/').slice(0, -1).join('/')}/${framework.value}`)
      } else {
        navigateTo(`/docs/getting-started`)
      }
    }
  })
}

const title = page.value?.seo?.title ? page.value.seo.title : page.value?.navigation?.title ? page.value.navigation.title : page.value?.title
const prefix = page.value?.path.includes('components/') || page.value?.path.includes('composables/') ? 'Vue ' : ''
const suffix = page.value?.path.includes('components/') ? 'Component ' : page.value?.path.includes('composables/') ? 'Composable ' : ''
// A `Vue X Component` title already says Vue, so only tag the framework on pages without that prefix
const frameworkSuffix = !prefix && page.value?.framework === 'vue' ? ' for Vue' : ''
const description = page.value?.seo?.description ? page.value.seo.description : page.value?.description

useSeoMeta({
  titleTemplate: `${prefix}%s ${suffix}- Nuxt UI${frameworkSuffix}`,
  title,
  ogTitle: `${prefix}${title} ${suffix}- Nuxt UI${frameworkSuffix}`,
  description,
  ogDescription: description
})

const path = computed(() => route.path.replace(/\/$/, ''))

useCanonical(computed(() => `/raw${path.value}.md`))

if (import.meta.server) {
  if (route.path.startsWith('/docs/components/')) {
    defineOgImage('Component.takumi', {
      title: page.value.title,
      description: page.value.description,
      slug: (route.params.slug as string[]).pop() as string
    })
  } else {
    defineOgImage('Docs.takumi', {
      title: page.value.title,
      description: page.value.description,
      headline: breadcrumb.value?.[breadcrumb.value.length - 1]?.label || 'Nuxt UI',
      framework: page.value?.framework
    })
  }

  useSchemaOrg([
    defineArticle({
      '@type': 'TechArticle',
      'headline': `${prefix}${title} ${suffix}`.trim(),
      'description': description
    }),
    defineBreadcrumb({
      itemListElement: breadcrumb.value?.map(item => ({
        name: item.label,
        item: item.to ? String(item.to) : undefined
      })) || []
    })
  ])
}

const { open, ask } = useChat()
const studioIcons = useStudioIcons()
const { track } = useAnalytics()

const links = computed(() => [{
  icon: studioIcons.pencil,
  label: 'Edit this page',
  to: `https://github.com/nuxt/ui/edit/v5/docs/content/${page?.value?.stem}.md`,
  target: '_blank'
}, {
  icon: 'i-simple-icons:markdown',
  label: 'Open as Markdown',
  to: `/raw${path.value}.md`,
  target: '_blank',
  onSelect: () => track('Page Action', { action: 'Open as Markdown', page: route.path })
}, {
  // Nuxi, the same mark every Ask trigger wears, so it doesn't skin with the pack
  icon: 'i-custom-nuxi',
  label: 'Explain this page',
  onSelect: () => ask('Read this documentation page and summarize it. I want to ask questions about it.')
}])
</script>

<template>
  <UPage
    v-if="page"
    :ui="open ? {
      center: 'lg:col-span-10',
      end: 'lg:hidden'
    } : undefined"
  >
    <UPageHeader :description="page.description">
      <template #headline>
        <UBreadcrumb :items="breadcrumb" />
      </template>

      <template #title>
        {{ page.title }}

        <UBadge
          v-if="page.navigation?.badge"
          :label="page.navigation?.badge"
          variant="subtle"
          size="lg"
          class="rounded-full align-middle"
        />
      </template>

      <template #links>
        <UButton
          v-for="link in page.links"
          :key="link.label"
          size="sm"
          color="neutral"
          variant="outline"
          :target="link.to?.startsWith('http') ? '_blank' : undefined"
          v-bind="link"
        >
          <template v-if="link.avatar" #leading>
            <UAvatar v-bind="link.avatar" size="3xs" :alt="`${link.label} avatar`" />
          </template>
        </UButton>
      </template>
    </UPageHeader>

    <UPageBody>
      <UTheme :props="{ prose: { h2: { anchor: true }, h3: { anchor: true }, h4: { anchor: true } } }">
        <ContentRenderer v-if="page.body" :value="page" />
      </UTheme>

      <USeparator v-if="surround?.filter(Boolean).length" />

      <UPageSurround :surround="(surround as any)" />
    </UPageBody>

    <template v-if="page?.body?.toc?.links?.length" #end>
      <UPageToc :links="page.body.toc.links" class="z-2" highlight highlight-variant="circuit">
        <template #bottom>
          <USeparator v-if="page.body?.toc?.links?.length" type="dashed" />

          <UNavigationMenu orientation="vertical" variant="link" :items="links" :ui="{ link: 'px-0' }" />

          <template v-if="!isDev">
            <USeparator type="dashed" />

            <AdsCarbon />
          </template>
        </template>
      </UPageToc>
    </template>
  </UPage>
</template>
