<template>
  <NuxtLayout
    name="default"
    header-shadow-class="hidden xl:block"
  >
    <template #header>
      <div class="max-sm:pt-2 py-6">
        <div class="flex items-center gap-4 bg-surface text-on-surface p-4 rounded-lg">
          <TextInput
            placeholder="Search for characters..."
            input-class="rounded-sm!"
            v-model="searchText"
            :delay-update="400"
            :listeners="{
              keydown: onKeyDown,
            }"
          />
          <button
            type="button"
            class="btn btn-primary text-sm py-3.5 font-medium min-h-12 min-w-12"
            aria-label="search"
            @click="onClickSearch"
          >
            <Icon name="lucide:search" />
            <span class="hidden md:inline-block">Search</span>
          </button>
        </div>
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
      <template v-else-if="characters!.results!.length === 0">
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
              v-for="ch of characters!.results"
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
          </TransitionGroup>

          <template v-if="characters!.info.pages > 1">
            <Pagination
              class="mt-10"
              :total-items="characters!.info.count"
              :page-size="20"
              :pageNumber="pageNumber"
              render-as="link"
              page-route-name="characters.list.page"
              page-param-name="page"
              :page-query="{ s: searchQuery }"
              first-page-route-name="characters.list"
              :visible-page-count="5"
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
const searchQuery = computed(() => (route.query.s as string) || "");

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
const searchText = ref(searchQuery.value);

//
const {
  pending,
  error,
  data: characters,
  refresh,
} = useAsyncData(
  () => `characters.list-${pageNumber.value}-${searchQuery.value}`,
  () => {
    return fetchRamList("character", {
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

//
function onClickSearch() {
  if (!pending.value) {
    router.push({ name: "characters.list", query: { s: searchText.value || undefined } });
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    onClickSearch();
  }
}
</script>

<script lang="ts">
const gridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6";
</script>
