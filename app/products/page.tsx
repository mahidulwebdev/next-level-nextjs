import { fetchProducts } from "@/components/handleFetch";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Product's",
  openGraph: {
    title: "Product's",
    description: "This is product page",
    images: [],
    tags: [],
    url: "http://localhost:3000/",
  },
  twitter: {
    title: "Product's",
    description: "This is product page",
    creator: "Next Commerce",
    images: [],
    card: "summary_large_image",
  },
};

async function Products() {
  const data = await fetchProducts();
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Products</h1>
            <p className="text-gray-600 mt-2">
              Explore our curated collection of premium items.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            Total: {data?.products.length} items
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {false ? (
            <div className="absolute left-1/2 right-1/2 bottom-1/2 top-1/2   bg-amber-500">
              <h1 className=" text-xl font-semibold flex">
                Loading....{" "}
                <span className="inline-block animate-spin ">⏳</span>{" "}
              </h1>
            </div>
          ) : (
            data?.products.map((product: any) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden border">
                  {/* Image */}
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h2 className="font-semibold text-lg text-gray-900 line-clamp-1">
                      {product.title}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <p className="text-green-600 font-bold text-lg">
                        ${product.price}
                      </p>

                      <span className="text-xs px-2 py-1 bg-gray-100 rounded-full">
                        {product.category}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
}

export default Products;
