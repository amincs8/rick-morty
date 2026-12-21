<template>
  <div class="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 animate-pulse">
    <SkeletonBlock class="size-45 lg:size-60" />
    <div class="grow">
      <SkeletonBlock class="w-50 lg:w-60 h-7 lg:h-9.5" />
      <div class="flex items-center gap-2 mt-4">
        <SkeletonBlock class="size-3 rounded-full!" />
        <SkeletonBlock class="w-32 h-5 rounded-full!" />
      </div>
    </div>
  </div>
</template>
