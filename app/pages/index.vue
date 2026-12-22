<template>
  <div class="container py-8 xl:py-16">
    <div class="flex flex-col gap-6 xl:gap-12 items-center">
      <TransitionGroup name="slide-up" appear>
        <template
          v-for="item of SECTIONS"
          :key="item.title"
        >
          <NuxtLink
            :to="item.to"
            :title="item.title"
            class="btn group/item block bg-surface text-on-surface border border-line rounded-2xl p-4 hover:border-primary hover:text-primary"
          >
            <div class="flex flex-wrap items-center gap-4">
              <div class="rounded-lg overflow-hidden">
                <img
                  :src="item.image"
                  class="group-hover/item:scale-105 transition-transform duration-300 object-cover"
                  width="320"
                  loading="lazy"
                />
              </div>
              <div>
                <div class="text-2xl xl:text-3xl font-medium">{{ item.title }}</div>
                <div class="xl:text-xl text-slate-300">{{ item.description }}</div>
              </div>
            </div>
          </NuxtLink>
        </template>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  name: "home",
});

useSeoMeta({
  description:
    "Explore the Rick and Morty universe. Discover characters, episodes, locations, and fascinating details from across the multiverse.",
  ogDescription: "Discover characters, episodes, and locations from across the multiverse.",
  ogImage: "/images/og-image.jpg",
  ogTitle: "Rick and Morty Encyclopedia",
  ogType: "website",
  title: "Rick and Morty Encyclopedia | Explore the Multiverse",
});
const SECTIONS = [
  {
    description: "Meet the bizarre characters across the multiverse.",
    image: "/assets/images/ced5e16ba512509c43fc4394b9e07ae1.jpeg",
    title: "Characters",
    to: { name: "characters.list" },
  },
  // {
  //   description: "Explore adventures from across the dimensions.",
  //   image: "/assets/images/e552e71ba58c4fdf30e3fcabf31b3ab5.jpeg",
  //   title: "Episodes",
  //   to: { name: "episodes.list" },
  // },
  // {
  //   description: "Discover strange worlds and extraordinary places.",
  //   image: "/assets/images/006c6939f3237d0c0b7a42d79ad4baa9.jpeg",
  //   title: "Locations",
  //   to: { name: "locations.list" },
  // },
];
</script>
