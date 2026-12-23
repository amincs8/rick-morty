<template>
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
</template>

<script lang="ts" setup>
// Emits & Props
const props = defineProps<{
  isPending?: boolean;
  routeName: string;
}>();

//
const route = useRoute();
const router = useRouter();

// Computeds & Refs
const searchQuery = computed(() => (route.query.s as string) || "");
const searchText = ref(searchQuery.value);

function onClickSearch() {
  if (!props.isPending) {
    router.push({ name: props.routeName, query: { s: searchText.value || undefined } });
  }
}

function onKeyDown(event: KeyboardEvent) {
  if (event.key === "Enter") {
    onClickSearch();
  }
}
</script>
