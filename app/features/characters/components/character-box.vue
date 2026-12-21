<template>
  <div class="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12">
    <div class="size-45 lg:size-60 overflow-hidden rounded-lg">
      <img
        :src="image"
        alt=""
        class="w-full object-cover"
        fetchpriority="high"
      />
    </div>
    <div class="grow">
      <div class="font-medium text-2xl/[28px] lg:text-[32px]/[38px]">{{ name }}</div>
      <div class="flex items-center gap-2 mt-2">
        <div
          class="size-3 rounded-full"
          :class="STATUS_CLASSES[status]"
        />
        <div>{{ `${status}-${species}` }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: Character["id"];
  name: Character["name"];
  status: Character["status"];
  species: Character["species"];
  image: Character["image"];
}>();
</script>
