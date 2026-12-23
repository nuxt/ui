<script setup lang="ts">
import { FieldSet, FieldLegend, FieldDescription, FieldGroup } from '@nuxt/ui/field'
</script>

<template>
  <FieldSet class="w-full max-w-sm">
    <FieldLegend>Address</FieldLegend>
    <FieldDescription>We need your address to deliver your order.</FieldDescription>
    <FieldGroup>
      <UField label="Street address" name="street">
        <UInput autocomplete="street-address" class="w-full" />
      </UField>
      <div class="grid grid-cols-2 gap-4">
        <UField label="City" name="city">
          <UInput autocomplete="address-level2" class="w-full" />
        </UField>
        <UField label="Postal code" name="postalCode">
          <UInput autocomplete="postal-code" class="w-full" />
        </UField>
      </div>
    </FieldGroup>
  </FieldSet>
</template>
