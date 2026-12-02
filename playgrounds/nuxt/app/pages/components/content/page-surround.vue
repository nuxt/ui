<script setup lang="ts">
const surround = [{
  title: 'ContentNavigation',
  path: '/components/content/content-navigation',
  description: 'A navigation component for displaying a list of links.'
}, {
  title: 'PageToc',
  path: '/components/content/page-toc',
  description: 'A table of contents component for displaying a list of links.'
}]
</script>

<template>
  <Navbar />

  <UPageSurround :surround="surround" />
</template>
