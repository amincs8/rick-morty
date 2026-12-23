<template>
  <div class="flex flex-col h-full">
    <h1 class="text-2xl font-bold mb-6">{{ name }}</h1>
    <div
      class="mt-auto mb-3 w-fit flex items-center gap-1 rounded-md bg-[#0AD7F1]/15 px-2 py-1 text-xs font-medium text-[#0AD7F1]"
    >
      <span>S{{ cEpisode.season }}</span>
      <span>·</span>
      <span>E{{ cEpisode.episode }}</span>
    </div>
    <div class="text-sm text-slate-400">{{ date }}</div>
  </div>
</template>

<script setup lang="ts">
import { normalizeEpisodeName } from "~/shared/convert";

const props = defineProps<{
  name: string;
  episode: string;
  date: string;
}>();

// Computeds
const cEpisode = computed(() => normalizeEpisodeName(props.episode));
</script>
