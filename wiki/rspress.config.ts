import { defineConfig } from "@rspress/core"

const base = "/developers/xray-libs/"
const siteOrigin = "https://wiki.xraynetwork.io"

export default defineConfig({
  root: "src/pages",
  outDir: "build/developers/xray-libs",
  base,
  siteOrigin,
  icon: "/xray-x.svg",
  themeDir: "src/theme",
  title: "XRAY Libs",
  logo: { light: "/xray-logo-light.svg", dark: "/xray-logo-dark.svg" },
  logoText: "Libs",
  description: "The XRAY JavaScript SDK and Cardano protocol libraries.",
  head: [
    ["meta", { property: "og:type", content: "website" }],
    ["link", { rel: "apple-touch-icon", href: `${base}xray-icon-180.png` }],
  ],
  route: { cleanUrls: true },
  themeConfig: {
    fallbackHeadingTitle: false,
    darkMode: "dark",
    enableAppearanceAnimation: false,
    nav: [
      {
        text: "Back to XRAY/Wiki",
        link: "https://wiki.xraynetwork.io/",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h14"/></svg>',
        position: "left"
      },
    ],
    sidebar: {
      "/": [
        {
          text: "Get started",
          collapsible: true,
          collapsed: false,
          items: [
            { text: "Overview", link: "/" },
            { text: "XRAY JS", link: "/js/" },
            { text: "Cardano Lib", link: "/cardano-lib/" },
          ],
        },
      ],
    },
  },
})
