<template>
  <NuxtLayout name="default">
    <div class="container py-8 xl:py-16">
      <template v-if="pending">
        <div
          :class="gridClass"
          key="pending"
        >
          <template
            v-for="index of 8"
            :key="index"
          >
            <CharacterCartSkeleton />
          </template>
        </div>
      </template>
      <template v-else-if="error">
        <ErrorState
          :message="error?.message"
          :retry="refresh"
        />
      </template>
      <template v-else-if="data!.results!.length === 0">
        <EmptyState :onAction="refresh" />
      </template>
      <template v-else>
        <div key="data">
          <div :class="gridClass">
            <template
              v-for="ch of data!.results"
              :key="ch.id"
            >
              <CharacterCart
                :id="ch.id"
                :name="ch.name"
                :status="ch.status"
                :species="ch.species"
                :image="ch.image"
              />
            </template>
          </div>
          <template v-if="data!.info.pages > 1">
            <Pagination
              class="mt-10"
              :total-items="data!.info.count"
              :page-size="20"
              :pageNumber="pageNumber"
              render-as="link"
              page-route-name="characters.list.page"
              page-param-name="page"
              first-page-route-name="characters.list"
            />
          </template>
        </div>
      </template>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import CharacterCartSkeleton from "~/features/characters/components/character-cart-skeleton.vue";
import CharacterCart from "~/features/characters/components/character-cart.vue";

definePageMeta({
  key: "characters.list",
  layout: false,
  name: "characters.list",
  scrollToTop: true,
});

//
const route = useRoute();
const router = useRouter();

// computeds
const pageNumber = computed(() => Number(route.params.page) || 1);

useSeoMeta({
  description:
    "Browse all Rick and Morty characters. Explore their profiles, species, origins, locations, and status.",
  ogDescription:
    "Explore characters from the Rick and Morty universe, including their profiles, species, and origins.",
  ogTitle: "Rick and Morty Characters",
  ogType: "website",
  title: () => {
    const t =
      pageNumber.value > 1
        ? `Rick and Morty Characters - Page ${pageNumber.value}`
        : "Rick and Morty Characters";

    return `${t} | Explore All Characters`;
  },
  twitterCard: "summary_large_image",
});

useHead({
  link: [
    {
      href: router.resolve("character.list").href,
      rel: "canonical",
    },
  ],
});

// refs
const searchText = ref("");

//
const { pending, error, data, refresh } = await useAsyncData(
  "characters",
  () => {
    return fetchCharacters(pageNumber.value);
  },
  {
    watch: [pageNumber],
  },
);
</script>

<script lang="ts">
const gridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";
</script>
