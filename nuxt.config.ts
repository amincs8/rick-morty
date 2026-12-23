import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      bodyAttrs: {
        class: "font-sans bg-page text-on-page",
      },
      link: [
        {
          href: "/assets/images/374a4a366e35df3e6eea148bb02030a5.svg",
          media: "(prefers-color-scheme: dark)",
          rel: "icon",
          type: "image/svg+xml",
        },
        {
          href: "/assets/images/e290ccf36df81ec085004d75785121f6.svg",
          media: "(prefers-color-scheme: dark)",
          rel: "icon",
          type: "image/svg+xml",
        },
        {
          href: "/assets/images/865318f1cbf3a41d91dcf86c8094f530.png",
          media: "(prefers-color-scheme: dark)",
          rel: "apple-touch-icon",
        },
        {
          href: "/assets/images/b8b8d265af593293650ac358db2eb487.png",
          media: "(prefers-color-scheme: light)",
          rel: "apple-touch-icon",
        },
      ],
    },
    rootAttrs: {
      id: "app",
    },
  },
  compatibilityDate: "2025-07-15",
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
    {
      path: "~/features",
      pathPrefix: false,
    },
  ],
  css: ["~/assets/css/main.css"],
  devtools: { enabled: true },
  imports: {
    dirs: ["~/shared/**", "~/features/**"],
  },
  modules: ["@nuxt/fonts", "@nuxt/devtools", "@nuxt/icon", "@netlify/nuxt"],
  nitro: {
    preset: "netlify",
  },
  runtimeConfig: {
    public: {
      rickAndMortiApiBase: "",
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
