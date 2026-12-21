<template>
  <div
    class="flex flex-col gap-4 rounded-xl border border-red-500/20 bg-red-400/5 p-6"
    role="alert"
  >
    <div class="flex flex-wrap items-center gap-3">
      <div
        class="flex size-12 items-center justify-center rounded-full bg-red-400/10 text-rose-400"
      >
        <Icon
          name="lucide:alert-circle"
          class="size-6"
        />
      </div>
      <div>
        <h3 class="font-semibold text-rose-400 text-xl">
          {{ title }}
        </h3>
      </div>
    </div>

    <div>
      <p class="max-w-md text-sm text-gray-400">
        {{ message }}
      </p>
    </div>

    <div>
      <button
        v-if="retry"
        type="button"
        class="btn btn-primary w-40 max-w-full"
        @click="retry"
      >
        <Icon
          name="lucide:refresh-cw"
          class="size-4"
        />
        {{ retryLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string;
    message?: string;
    retryLabel?: string;
    retry?: () => void | Promise<void>;
  }>(),
  {
    message: "We couldn't load the data. Please try again.",
    retryLabel: "Try again",
    title: "Something went wrong",
  },
);
</script>
