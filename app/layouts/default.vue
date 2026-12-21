<template>
  <AppHeader :shadow-class="headerShadowClass">
    <slot name="header" />
  </AppHeader>
  <main>
    <slot />
  </main>
</template>

<script setup lang="ts">
import type { ClassValue } from "vue";

defineProps<{
  headerShadowClass?: ClassValue;
}>();
</script>
