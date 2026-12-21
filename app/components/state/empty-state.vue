<template>
  <div
    class="flex flex-col items-center justify-center gap-3 rounded-xl border border-surface-secondary bg-surface-secondary/75 p-6 text-center"
    role="status"
  >
    <div class="flex size-12 items-center justify-center rounded-full bg-surface text-on-surface">
      <Icon
        name="lucide:search-x"
        class="size-6"
      />
    </div>

    <div class="space-y-1">
      <h3 class="font-semibold">
        {{ title }}
      </h3>

      <p class="max-w-md text-sm text-gray-300">
        {{ message }}
      </p>
    </div>

    <div>
      <button
        v-if="onAction"
        type="button"
        class="btn btn-outline btn-text-primary btn-outline-primary! w-40 max-w-full"
        @click="onAction"
      >
        <Icon
          name="lucide:rotate-ccw"
          class="size-4"
        />
        {{ actionLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
  }>(),
  {
    actionLabel: "Clear filters",
    message:
      "We couldn't find anything matching your search. Try adjusting your search or filters.",
    title: "No results found",
  },
);
</script>
