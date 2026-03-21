import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/checkout/", "/profile/", "/orders/"],
    },
    sitemap: "https://melotonics.vercel.app/sitemap.xml",
  };
}
