<template>
  <div>
    <div class="flex flex-wrap items-center gap-3">
      <Icon
        :name="iconName"
        class="text-2xl text-primary"
      />
      <h2 class="font-medium text-2xl">{{ title }}</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6">
      <template v-if="isLoading">
        <template
          v-for="index in 8"
          :key="index"
        >
          <CharacterDataCartSkeleton />
        </template>
      </template>
      <template v-else>
        <slot />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import CharacterDataCartSkeleton from "./character-data-cart-skeleton.vue";

defineProps<{
  title: string;
  iconName: string;
  isLoading?: boolean;
}>();
</script>
