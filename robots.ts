import { MetadataRoute } from "next";
/*
---> in an stuctured way define how an search bot behave with this page
*/ 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "*",
        disallow: ["/admin/*"],
      },
      {
        userAgent: ["Applebot", "Bingbot"],
        allow: "*",
        disallow: ["/admin/*"],
      },
    ],
    sitemap: "http://localhost:3000/sitemap.xml",
  };
}
