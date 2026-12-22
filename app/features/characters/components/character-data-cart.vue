<template>
  <div class="bg-[#0AD7F10A] rounded-4 p-4 space-y-4">
    <div class="text-xl font-bold">{{ name }}</div>
    <div class="text-[#0AD7F1]">{{ title }}</div>
    <div class="text-[#989898]">{{ value }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string;
  title: string;
  value: string;
}>();
</script>
