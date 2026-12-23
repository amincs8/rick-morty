type RenderAs = "anchor" | "button" | "link";

interface PaginationOptions {
  totalItems: number;
  pageSize: number;
  currentPage: number;
  renderAs: RenderAs;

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

  visiblePageCount: number;
  pageLabel: string | ((page: number) => string);

  pageRouteName?: string;
  firstPageRouteName?: string;
  pageParamName?: string;
  pageParam?: Record<string, string | number>;
  pageQueryName?: string;
  pageQuery?: Record<string, string | number>;
  pagePath?: string;
  firstPagePath?: string;
}

interface PaginationNode {
  key: string | number;
  tag: string;
  attrs: Record<string, unknown>;
  page: number;
  label: string | number | { iconName: string };
}

interface CreateNodeOptions {
  key: PaginationNode["key"];
  label?: PaginationNode["label"];
  title?: string;
  className?: string;
  isActive?: boolean;
  page?: number;
}

type NavigationOptions = Pick<
  PaginationOptions,
  | "pageRouteName"
  | "firstPageRouteName"
  | "pageParamName"
  | "pageQueryName"
  | "pagePath"
  | "firstPagePath"
  | "pageQuery"
  | "pageParam"
>;

function createNode(
  tag: string,
  attrs: Record<string, unknown>,
  {
    key,
    label = "",
    title = "",
    className = "",
    isActive = false,
    page = Number(key) || 0,
  }: CreateNodeOptions,
): PaginationNode {
  return {
    attrs: {
      class: [
        "btn rounded-full p-0! min-w-6 w-fit h-6",
        isActive ? "btn-primary" : "hover:btn-primary-hover",
        className,
      ],
      title,
      ...attrs,
    },
    key,
    label,
    page,
    tag,
  };
}

function getPageLabel(template: PaginationOptions["pageLabel"], page: number): string {
  return typeof template === "function"
    ? template(page)
    : template.replace(/\{page\}/g, String(page));
}

function getVisiblePages(totalPages: number, currentPage: number, visiblePageCount: number) {
  if (totalPages <= visiblePageCount) {
    return { end: totalPages - 1, start: 2 };
  }

  const pageCount = Math.max(3, visiblePageCount);
  const middleCount = pageCount - 2;

  let start = Math.max(2, currentPage - Math.floor(middleCount / 2));
  let end = start + middleCount - 1;

  if (end > totalPages - 1) {
    end = totalPages - 1;
    start = end - middleCount + 1;
  }

  return { end, start };
}

const RENDER_AS_META: Record<
  RenderAs,
  {
    tag: string;
    propsCreator: (options: NavigationOptions, page: number) => Record<string, unknown>;
  }
> = {
  anchor: {
    propsCreator: ({ firstPagePath, pagePath, pageParamName }, page) => ({
      href: page === 1 ? firstPagePath : pagePath?.replace(`:${pageParamName}`, String(page)),
    }),
    tag: "a",
  },

  button: {
    propsCreator: () => ({
      type: "button",
    }),
    tag: "button",
  },

  link: {
    propsCreator: (
      { pageRouteName, firstPageRouteName, pageParamName, pageQueryName, pageQuery, pageParam },
      page,
    ) => {
      const to: Record<string, unknown> = {
        name: page === 1 ? firstPageRouteName : pageRouteName,
        params: { ...pageParam },
        query: { ...pageQuery },
      };

      if (page !== 1) {
        if (pageParamName) {
          (to.params as Record<string, unknown>)[pageParamName] = page;
        } else if (pageQueryName) {
          (to.query as Record<string, unknown>)[pageQueryName] = page;
        }
      }

      return { to };
    },
    tag: "NuxtLink",
  },
};

export function createPaginationNodes(options: PaginationOptions): PaginationNode[] {
  const {
    totalItems,
    pageSize,
    currentPage,
    renderAs,
    hideFirstLast = false,
    hidePreviousNext = false,
    firstIcon,
    firstTitle,
    lastIcon,
    lastTitle,
    previousIcon,
    previousTitle,
    nextIcon,
    nextTitle,
    visiblePageCount,
    pageLabel,
  } = options;

  if (!Number.isInteger(pageSize) || pageSize <= 0) {
    throw new RangeError("pageSize must be a positive integer.");
  }

  const totalPages = Math.ceil(Math.max(0, totalItems) / pageSize);

  if (totalPages === 0) {
    return [];
  }

  const page = Math.min(totalPages, Math.max(1, Math.floor(currentPage)));

  const { tag, propsCreator } = RENDER_AS_META[renderAs];

  const nodes: PaginationNode[] = [];
  const { start, end } = getVisiblePages(totalPages, currentPage, visiblePageCount);

  const addNavigationNode = (key: string, target: number, iconName: any, title?: string) => {
    nodes.push(
      createNode(tag, propsCreator(options, target), {
        key,
        label: {
          iconName,
        },
        page: target,
        title,
      }),
    );
  };
  const addEllipsis = () => {
    nodes.push(
      createNode(
        "div",
        { class: "size-6 text-center" },
        { key: `ellipsis-${nodes.length}`, label: "..." },
      ),
    );
  };

  const addPageNode = (key: number) => {
    nodes.push(
      createNode(tag, propsCreator(options, key), {
        isActive: key === page,
        key,
        label: key,
        page: key,
        title: getPageLabel(pageLabel, key),
      }),
    );
  };

  if (!hideFirstLast) {
    addNavigationNode("first", 1, firstIcon, firstTitle);
  }

  if (!hidePreviousNext) {
    addNavigationNode("previous", Math.max(1, page - 1), previousIcon, previousTitle);
  }

  addPageNode(1);
  if (start > 2) {
    addEllipsis();
  }

  for (let index = start; index <= end; ++index) {
    addPageNode(index);
  }

  if (end < totalPages - 1) {
    addEllipsis();
  }

  addPageNode(totalPages);

  if (!hidePreviousNext) {
    addNavigationNode("next", Math.min(totalPages, page + 1), nextIcon, nextTitle);
  }

  if (!hideFirstLast) {
    addNavigationNode("last", totalPages, lastIcon, lastTitle);
  }

  return nodes;
}
