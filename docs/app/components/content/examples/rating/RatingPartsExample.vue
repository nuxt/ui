<script setup lang="ts">
import { Rating, RatingItem, RatingIndicator, RatingIcon, RatingEmptyIcon } from '@nuxt/ui/rating'
</script>

<template>
  <Rating :default-value="3" :max="10" color="error" aria-label="Spiciness" :get-value-label="(value: number) => `${value} chilies`">
    <RatingItem v-slot="{ state }">
      <RatingEmptyIcon name="i-lucide-flame" />

      <RatingIndicator>
        <RatingIcon name="i-lucide-flame" :class="state.index > 7 ? 'text-error' : 'text-warning'" />
      </RatingIndicator>
    </RatingItem>
  </Rating>
</template>
