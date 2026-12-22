<template>
  <header class="bg-linear-90 from-page to-50% to-[#0E0E0E] overflow-hidden">
    <div class="container relative z-0">
      <div
        class="absolute -z-10 w-50 h-38 rounded-full bg-primary blur-[180px] top-[28%] left-40"
        :class="shadowClass"
      ></div>
      <div class="py-3 mb-1">
        <NuxtLink
          :to="{ name: 'home' }"
          title="Rick & Morty Home Page"
        >
          <img
            src="/assets/images/121cc4fb7e3347f8fe07b4546313d172.png"
            width="116"
            height="36"
            class="w-29 h-9 leading-8"
            alt="Rick & Morty"
          />
        </NuxtLink>
      </div>
      <slot />
    </div>
  </header>
</template>

<script setup lang="ts">
import type { ClassValue } from "vue";

defineProps<{
  shadowClass?: ClassValue;
}>();
</script>
