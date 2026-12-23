<template>
  <NuxtLayout name="default">
    <template #header>
      <div class="max-sm:pt-8 py-16">
        <template v-if="pending">
          <EpisodeBoxSkeleton />
        </template>
        <template v-else-if="episode">
          <EpisodeBox
            :name="episode!.name"
            :date="episode!.air_date"
            :episode="episode!.episode"
          />
        </template>
      </div>
    </template>
    <div class="container py-8 xl:py-16">
      <template v-if="error">
        <ErrorState :retry="refresh" />
      </template>
      <template v-else>
        <div>
          <DataBox
            title="Characters"
            icon-name="lucide:users-round"
            :is-loading="pending || !episode?.charactersData"
          >
            <template #loading>
              <TransitionGroup
                name="slide-up"
                appear
              >
                <template
                  v-for="index in 8"
                  :key="index"
                >
                  <CharacterCartSkeleton />
                </template>
              </TransitionGroup>
            </template>
            <TransitionGroup
              name="slide-up"
              appear
            >
              <template
                v-for="ch of episode!.charactersData"
                :key="ch.id"
              >
                <CharacterCart
                  :id="ch.id"
                  :name="ch.name"
                  :image="ch.image"
                  :status="ch.status"
                  :species="ch.species"
                />
              </template>
            </TransitionGroup>
          </DataBox>
        </div>
      </template>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  name: "episode.item",
  scrollToTop: true,
});

//
const route = useRoute();

//
const episodeId = computed(() => Number(route.params.id) || 0);
//
const {
  data: episode,
  pending,
  error,
  refresh,
} = useAsyncData(
  () => `episode-${episodeId.value}`,
  async () => {
    const episodeResult = await fetchRamItem("episode", episodeId.value);

    return {
      ...episodeResult,
      charactersData: await fetchItemFromUrls("character", episodeResult.characters),
    };
  },
);

if (error.value?.status === 404) {
  throw createError({
    statusCode: 404,
    statusMessage: "Episode Not Found",
  });
}

if (episode.value) {
  useSeoMeta({
    description: () => {
      const { season, episode: ep } = normalizeEpisodeName(episode.value!.episode);
      return `Explore ${episode.value!.name}, Season ${season}, Episode ${ep}. Discover its air date and characters.`;
    },
    ogDescription: () =>
      `Discover episode details, air date, and characters from ${episode.value!.name}.`,
    ogTitle: () => `${episode.value!.name} | Rick and Morty`,
    ogType: "website",
    title: () => `${episode.value!.name} | Rick and Morty`,
  });
}
</script>
