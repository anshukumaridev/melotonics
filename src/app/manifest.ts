import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Melotonics - Electronic Components Store",
    short_name: "Melotonics",

    description:
      "Buy electronic components online including sensors, ICs, microcontrollers and development boards.",

    start_url: "/",
    display: "standalone",
    orientation: "portrait",

    background_color: "#0f172a",
    theme_color: "#0f172a",

    lang: "en-IN",

    categories: ["shopping", "electronics", "technology"],

    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],

    shortcuts: [
      {
        name: "Browse Products",
        url: "/products",
      },
      {
        name: "View Cart",
        url: "/cart",
      },
      {
        name: "My Orders",
        url: "/orders",
      },
    ],
  };
}