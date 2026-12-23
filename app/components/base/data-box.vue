<template>
  <div>
    <div class="flex flex-wrap items-center gap-3 mb-5 xl:mb-6">
      <Icon
        :name="iconName"
        class="text-2xl text-primary"
      />
      <h2 class="font-medium text-2xl">{{ title }}</h2>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 xl:gap-6">
      <template v-if="isLoading">
        <template
          v-for="index in loadingItems"
          :key="index"
        >
          <slot name="loading" />
        </template>
      </template>
      <template v-else>
        <slot />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    iconName: string;
    isLoading?: boolean;
    loadingItems?: number;
  }>(),
  {
    loadingItems: 8,
  },
);
</script>
