<template>
  <div class="border border-line rounded-2xl p-4 bg-surface text-on-surface animate-pulse space-y-4">
    <SkeletonBlock class="w-full aspect-square" />
    <SkeletonBlock class="w-2/3 h-6" />
    <div class="flex items-center gap-2">
      <SkeletonBlock class="size-3 rounded-full!" />
      <SkeletonBlock class="w-1/3 h-5 rounded-full!" />
    </div>
  </div>
</template>

<script setup lang="ts"></script>
