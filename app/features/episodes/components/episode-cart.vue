<template>
  <NuxtLink
    class="group/character block border border-line rounded-2xl p-4 bg-surface text-on-surface duration-300 transition-all hover:text-primary hover:border-primary"
    :to="{ name: 'episode.item', params: { id } }"
    :title="`Episode ${name}`"
  >
    <div class="flex flex-col h-full">
      <div class="text-xl font-bold mb-6">{{ name }}</div>
      <div
        class="mt-auto mb-3 w-fit flex items-center gap-1 rounded-md bg-[#0AD7F1]/15 px-2 py-1 text-xs font-medium text-[#0AD7F1]"
      >
        <span>S{{ cEpisode.season }}</span>
        <span>·</span>
        <span>E{{ cEpisode.episode }}</span>
      </div>
      <div class="text-sm text-slate-400">{{ date }}</div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import { normalizeEpisodeName } from "~/shared/convert";

const props = defineProps<{
  id: number;
  name: string;
  episode: string;
  date: string;
}>();

// Computeds
const cEpisode = computed(() => normalizeEpisodeName(props.episode));
</script>
