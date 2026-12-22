<template>
  <NuxtLayout name="default">
    <template #header>
      <div class="max-sm:pt-8 py-16">
        <template v-if="pending">
          <CharacterBoxSkeleton />
        </template>
        <template v-else-if="character">
          <CharacterBox
            :id="character!.id"
            :image="character!.image"
            :name="character!.name"
            :status="character!.status"
            :species="character!.species"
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
          <CharacterData
            title="Episodes"
            icon-name="fa7-solid:rectangle-list"
            class="mb-8 xl:mb-16"
            :is-loading="pending || !character"
          >
            <TransitionGroup
              name="slide-up"
              appear
            >
              <template
                v-for="ep of character!.episodesData"
                :key="ep.id"
              >
                <CharacterDataCart
                  :name="ep.name"
                  :title="ep.episode"
                  :value="ep.air_date"
                />
              </template>
            </TransitionGroup>
          </CharacterData>
          <CharacterData
            title="Locations"
            icon-name="heroicons:map-pin-16-solid"
            :is-loading="pending || !character!.locationData"
          >
            <TransitionGroup
              name="slide-up"
              appear
            >
              <CharacterDataCart
                :name="character!.locationData!.name"
                :title="character!.locationData!.type"
                :value="character!.locationData!.dimension"
              />
            </TransitionGroup>
          </CharacterData>
        </div>
      </template>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  name: "character.item",
  scrollToTop: true,
});

//
const route = useRoute();

//
const characterId = computed(() => Number(route.params.id) || 0);

//
const {
  data: character,
  pending,
  error,
  refresh,
} = await useAsyncData(
  () => `character-${characterId.value}`,
  async () => {
    const charResult = await fetchRamItem("character", characterId.value);

    return {
      ...charResult,
      episodesData: (await fetchItemFromUrls("episode", charResult.episode)).sort(
        (a, b) => a.id - b.id,
      ),
      locationData: await fetchItemFromUrls("location", charResult.location.url),
    };
  },
);

if (error.value?.status === 404) {
  throw createError({
    statusCode: 404,
    statusMessage: "Character Not Found",
  });
}

if (character.value) {
  useSeoMeta({
    description: () =>
      `Discover ${character.value!.name}'s stats, abilities, type, evolution chain, and characteristics in the Rick&Morty creature encyclopedia.`,
    ogDescription: () =>
      `Explore ${character.value!.name} in the Rick&Morty creature encyclopedia.`,
    ogImage: () => character.value!.image,
    ogTitle: () => `${character.value!.name} | Rick&Morty`,
    title: () => `${character.value!.name} | Rick&Morty`,
  });
}
</script>
