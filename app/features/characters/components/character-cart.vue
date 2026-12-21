<template>
  <NuxtLink
    class="group/character block border border-line rounded-2xl p-4 bg-surface text-on-surface duration-300 transition-all hover:text-primary hover:border-primary"
    :to="{ name: 'character.item', params: { id } }"
    :title="`Character ${name}`"
  >
    <div class="space-y-4">
      <div class="w-full aspect-square overflow-hidden rounded-lg">
        <img
          :src="image"
          alt=""
          class="w-full object-cover group-hover/character:scale-105 duration-300 transition-transform"
          loading="lazy"
        />
      </div>
      <div class="text-xl font-bold">{{ name }}</div>
      <div class="flex items-center gap-2">
        <div
          class="size-3 rounded-full"
          :class="STATUS_CLASSES[status]"
        />
        <div>{{ `${status}-${species}` }}</div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{
  id: Character["id"];
  name: Character["name"];
  status: Character["status"];
  species: Character["species"];
  image: Character["image"];
}>();
</script>

<script lang="ts">
const STATUS_CLASSES: Record<Character["status"], string> = {
  Alive: "bg-[#00FF80]",
  Dead: "bg-[#FF1E00]",
  unknown: "bg-slate-500",
};
</script>
