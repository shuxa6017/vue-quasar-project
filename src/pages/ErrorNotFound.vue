<template>
  <q-page
    padding
    class="column items-center justify-center text-center q-gutter-md"
  >
    <div class="text-h3 text-weight-bold">404</div>
    <div class="text-subtitle1 text-grey-7">
      The page you are looking for does not exist.
    </div>
    <q-btn
      color="primary"
      unelevated
      label="Go to dashboard"
      :to="{ name: 'home' }"
      class="q-mt-md"
    />
  </q-page>
</template>

<script setup lang="ts">
// Simple 404 page to handle unknown routes.
</script>


