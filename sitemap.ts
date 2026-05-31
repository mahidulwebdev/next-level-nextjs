import { MetadataRoute } from "next";
import { fetchProducts } from "./components/handleFetch";
/*
--> that defines what entries can appear in your sitemap.
*/
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await fetchProducts();
  const products = data.map((product: any) => {
    return {
      url: `http://localhost:3000/products/${product?.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    };
  });

  return [
    {
      url: "http://localhost:3000/",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
      alternates: {
        /*
         ----> Used for multilingual websites
         Real-world use :
         Suppose your site supports:
         English ,French ,Bangla
         Then Google knows these pages are translations of each other.
        */
        // languages: {
        //   en: "https://example.com",
        //   fr: "https://example.com/fr",
        //   bn: "https://example.com/bn",
        // },
      },
      images: [],
      videos: [
        /*
        ----> Used for video content.
         {
            title: "Product Demo",
            thumbnail_loc: "https://example.com/thumb.jpg",
            description: "How the product works",
          },

          Real-world use
          Useful for:
            Video courses
            YouTube-like platforms
            Product demo pages
            Tutorials
        */
      ],
    },
    {
      url: "http://localhost:3000/products",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: "http://localhost:3000/about",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: "http://localhost:3000/contact",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    ...products,
  ];
}
