<template>
  <NuxtLayout
    name="default"
    header-shadow-class="hidden xl:block"
  >
    <template #header>
      <div class="max-sm:pt-2 py-6">
        <HeaderSearchBox
          route-name="episodes.list"
          :is-pending="pending"
        />
      </div>
    </template>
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
            <EpisodeCartSkeleton />
          </template>
        </div>
      </template>
      <template v-else-if="error">
        <ErrorState
          :message="error?.message"
          :retry="refresh"
        />
      </template>
      <template v-else-if="episodes!.results!.length === 0">
        <EmptyState />
      </template>
      <template v-else>
        <div key="data">
          <TransitionGroup
            name="slide-up"
            tag="div"
            :class="gridClass"
            appear
          >
            <template
              v-for="ep of episodes!.results"
              :key="ep.id"
            >
              <EpisodeCart
                :id="ep.id"
                :name="ep.name"
                :episode="ep.episode"
                :date="ep.air_date"
              />
            </template>
          </TransitionGroup>

          <template v-if="episodes!.info.pages > 1">
            <Pagination
              class="mt-10"
              :total-items="episodes!.info.count"
              :page-size="20"
              :pageNumber="pageNumber"
              render-as="link"
              page-route-name="episodes.list.page"
              page-param-name="page"
              :page-query="{ s: searchQuery }"
              first-page-route-name="episodes.list"
              :visible-page-count="5"
            />
          </template>
        </div>
      </template>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({
  key: "episodes.list",
  layout: false,
  name: "episodes.list",
  scrollToTop: true,
});

//
const route = useRoute();
const router = useRouter();

// computeds
const pageNumber = computed(() => Number(route.params.page) || 1);
const searchQuery = computed(() => (route.query.s as string) || "");

useSeoMeta({
  description:
    "Explore all Rick and Morty episodes. Browse episode guides, season information, air dates, and details from across the multiverse.",
  ogDescription:
    "Browse every Rick and Morty episode, explore seasons, and discover episode details.",
  ogTitle: "Rick and Morty Episodes",
  ogType: "website",
  title: () => {
    const t =
      pageNumber.value > 1
        ? `Rick and Morty Episodes - Page ${pageNumber.value}`
        : "Rick and Morty Episodes";

    return `${t} | Explore All Episodes`;
  },
});

useHead({
  link: [
    {
      href: router.resolve("episodes.list").href,
      rel: "canonical",
    },
  ],
});

//
const {
  pending,
  error,
  data: episodes,
  refresh,
} = useAsyncData(
  () => `episodes.list-${pageNumber.value}-${searchQuery.value}`,
  () => {
    return fetchRamList("episode", {
      name: searchQuery.value || undefined,
      page: pageNumber.value,
    });
  },
);

watch(pending, () => {
  nextTick(() => {
    window.scrollTo(0, 0);
  });
});
</script>

<script lang="ts">
const gridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";
</script>
