<template>
  <UForm>
    <UField id="emailField" name="email" label="Email">
      <UInput id="email" />
    </UField>
    <UField id="passwordField" name="password" label="Password">
      <UInput id="password" />
    </UField>

    <UForm name="nested" nested>
      <UField id="nestedField" name="field" label="Nested Field">
        <UInput id="nested" />
      </UField>
    </UForm>
  </UForm>
</template>
