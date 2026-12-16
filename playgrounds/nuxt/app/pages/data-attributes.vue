<script setup lang="ts">
import { nextTick, onMounted, ref, useTemplateRef } from 'vue'
import { Tabs, TabsList, TabsIndicator, TabsTab, TabsPanel } from '@nuxt/ui/tabs'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectInput, SelectList, SelectItem } from '@nuxt/ui/select'
import { Field, FieldLabel, FieldControl, FieldError } from '@nuxt/ui/field'
import { InputGroup, Input } from '@nuxt/ui/input'
import { Menu, MenuTrigger, MenuContent, MenuItem } from '@nuxt/ui/menu'
import { Card, CardHeader, CardTitle, CardBody } from '@nuxt/ui/card'
import { Slider, SliderControl, SliderTrack, SliderThumb } from '@nuxt/ui/slider'
import { Pagination, PaginationList, PaginationItem, PaginationLink } from '@nuxt/ui/pagination'
import { useTour } from '@nuxt/ui/composables'

// Prototype: the data attributes asked for in #5137, #6610, #6835, #2746, #5869 and #6782, set on parts.
// The table at the bottom reads them back from the DOM: the element each one landed on.

const countries = [{ value: 'fr', label: 'France' }, { value: 'de', label: 'Germany' }]
const tour = useTour([{ target: '[data-tour="settings"]', title: 'Settings live here' }])

const root = useTemplateRef('root')
const found = ref<{ attribute: string, tag: string, role: string, slot: string }[]>([])
const attributes = ['data-testid', 'data-tour', 'data-sentry-mask', 'data-track', 'data-builder-id', 'rel', 'aria-label', 'id']

function read() {
  found.value = attributes.flatMap(attribute => [...(root.value?.querySelectorAll<HTMLElement>(`[data-proto] [${attribute}]`) ?? [])]
    .filter(element => attribute !== 'id' || !element.id.startsWith('ui-sdk-'))
    .filter(element => attribute !== 'aria-label' || element.closest('[data-proto="aria"]'))
    .map(element => ({
      attribute: `${attribute}="${element.getAttribute(attribute)}"`,
      tag: element.tagName.toLowerCase(),
      role: element.getAttribute('role') ?? '',
      slot: element.dataset.slot ?? ''
    })))
}

onMounted(async () => {
  await nextTick()
  read()
})
</script>

<template>
  <div ref="root" class="flex flex-col gap-8 p-6 max-w-3xl">
    <section data-proto="e2e" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        E2E test ids (#5137, #6835, #2746)
      </h2>

      <Select>
        <SelectTrigger data-testid="country" class="w-48">
          <SelectValue placeholder="Country" />
        </SelectTrigger>
        <SelectContent>
          <SelectInput data-testid="country-search" placeholder="Search" />
          <SelectList>
            <SelectItem v-for="country in countries" :id="`country-${country.value}`" :key="country.value" :value="country.value" :data-testid="`country-${country.value}`">
              {{ country.label }}
            </SelectItem>
          </SelectList>
        </SelectContent>
      </Select>

      <Field invalid class="w-64">
        <FieldLabel>Email</FieldLabel>
        <FieldControl data-testid="email">
          <template #render="{ props }">
            <UInput v-bind="props" />
          </template>
        </FieldControl>
        <FieldError data-testid="email-error" match>
          Required
        </FieldError>
      </Field>
    </section>

    <section data-proto="tour" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        Tours (data-tour + useTour)
      </h2>

      <Tabs default-value="general" class="w-80">
        <TabsList>
          <TabsIndicator />
          <TabsTab value="general">
            General
          </TabsTab>
          <TabsTab value="settings" data-tour="settings">
            Settings
          </TabsTab>
        </TabsList>
        <TabsPanel value="general" class="p-2 text-sm">
          General panel
        </TabsPanel>
        <TabsPanel value="settings" class="p-2 text-sm">
          Settings panel
        </TabsPanel>
      </Tabs>

      <UPopover :open="tour.open.value" :content="{ anchor: tour.reference.value, side: 'bottom' }">
        <UButton label="Start tour" variant="outline" class="self-start" @click="tour.start()" />
        <template #content>
          <div class="p-3 text-sm flex items-center gap-3">
            {{ tour.current.value?.title }}
            <UButton size="xs" label="Done" @click="tour.finish()" />
          </div>
        </template>
      </UPopover>
    </section>

    <section data-proto="replay" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        Session replay (Sentry mask on the input itself)
      </h2>

      <InputGroup class="w-64">
        <Input data-sentry-mask placeholder="Card number" />
      </InputGroup>
    </section>

    <section data-proto="analytics" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        Analytics (tracking attribute on a menu item)
      </h2>

      <Menu>
        <MenuTrigger>
          <template #render="{ props }">
            <UButton v-bind="props" label="Actions" variant="outline" class="self-start" />
          </template>
        </MenuTrigger>
        <MenuContent>
          <MenuItem data-track="export-csv">
            Export CSV
          </MenuItem>
        </MenuContent>
      </Menu>
    </section>

    <section data-proto="builder" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        Visual builder (an id per element)
      </h2>

      <Card data-builder-id="card-1" class="w-64">
        <CardHeader data-builder-id="card-1.header">
          <CardTitle data-builder-id="card-1.title">
            Pro plan
          </CardTitle>
        </CardHeader>
        <CardBody data-builder-id="card-1.body">
          Everything in Free, and more.
        </CardBody>
      </Card>
    </section>

    <section data-proto="aria" class="flex flex-col gap-3">
      <h2 class="text-sm font-medium text-strong">
        aria and links (#6782, #5869)
      </h2>

      <Slider :default-value="20" class="w-64">
        <SliderControl>
          <SliderTrack />
          <SliderThumb aria-label="Volume" />
        </SliderControl>
      </Slider>

      <Pagination :total="50" :default-page="1">
        <PaginationList>
          <PaginationItem v-for="page in [1, 2, 3]" :key="page">
            <PaginationLink :page="page" :href="`#page-${page}`" rel="nofollow">
              {{ page }}
            </PaginationLink>
          </PaginationItem>
        </PaginationList>
      </Pagination>
    </section>

    <section class="flex flex-col gap-2">
      <div class="flex items-center gap-3">
        <h2 class="text-sm font-medium text-strong">
          Where each attribute landed
        </h2>
        <UButton size="xs" variant="outline" label="Read again" @click="read" />
      </div>

      <table class="text-xs font-mono">
        <thead class="text-muted text-start">
          <tr>
            <th class="text-start pe-4">
              attribute
            </th>
            <th class="text-start pe-4">
              element
            </th>
            <th class="text-start pe-4">
              role
            </th>
            <th class="text-start">
              data-slot
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in found" :key="row.attribute + row.slot" data-testid="landed">
            <td class="pe-4">
              {{ row.attribute }}
            </td>
            <td class="pe-4">
              {{ row.tag }}
            </td>
            <td class="pe-4">
              {{ row.role }}
            </td>
            <td>{{ row.slot }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>
