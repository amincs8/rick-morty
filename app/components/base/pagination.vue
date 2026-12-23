<template>
  <div class="flex flex-wrap items-center justify-center gap-2">
    <template
      v-for="node of nodes"
      :key="node.key"
    >
      <component
        :is="TAGS[node.tag] ?? node.tag"
        v-bind="node.attrs"
        v-on="
          node.tag === 'button'
            ? {
                click: () => {
                  currentPage = node.page;
                },
              }
            : {}
        "
      >
        <template v-if="typeof node.label === 'object'">
          <Icon :name="node.label.iconName" />
        </template>
        <template v-else>
          {{ node.label }}
        </template>
      </component>
    </template>
  </div>
</template>

<script setup lang="ts">
// Emits & Props
const emit = defineEmits<{
  "update:page-number": [number];
}>();
const props = withDefaults(
  defineProps<{
    totalItems: number;
    pageSize: number;
    pageNumber: number;
    renderAs: "anchor" | "button" | "link";

    hideFirstLast?: boolean;
    hidePreviousNext?: boolean;

    firstIcon?: string;
    firstTitle?: string;
    lastIcon?: string;
    lastTitle?: string;

    previousIcon?: string;
    previousTitle?: string;
    nextIcon?: string;
    nextTitle?: string;

    visiblePageCount?: number;
    pageLabel?: string | ((page: number) => string);

    pageRouteName?: string;
    firstPageRouteName?: string;
    pageParamName?: string;
    pageParam?: Record<string, string | number>;
    pageQueryName?: string;
    pageQuery?: Record<string, string | number>;
    pagePath?: string;
    firstPagePath?: string;
  }>(),
  {
    firstIcon: "lucide:chevrons-left",
    firstTitle: "Start",
    hideFirstLast: false,
    hidePreviousNext: false,
    lastIcon: "lucide:chevrons-right",
    lastTitle: "End",
    nextIcon: "lucide:chevron-right",
    nextTitle: "Next Page",
    pageLabel: "Page {page}",
    previousIcon: "lucide:chevron-left",
    previousTitle: "Prev Page",
    visiblePageCount: 7,
  },
);

const TAGS: Record<string, ReturnType<typeof resolveComponent>> = {
  NuxtLink: resolveComponent("NuxtLink"),
};

// refs
const currentPage = ref(0);
const nodes = computed(() =>
  createPaginationNodes({
    ...props,
    currentPage: currentPage.value,
    visiblePageCount: props.visiblePageCount,
  }),
);

// Watches
watch(
  () => props.pageNumber,
  (newValue) => {
    currentPage.value = newValue;
  },
  { immediate: true },
);

watch(currentPage, (newValue) => {
  emit("update:page-number", newValue);
});
</script>
