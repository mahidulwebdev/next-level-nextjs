import { fetchProducts } from "@/components/handleFetch";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: any) {
  const { id } = await params;
  const product = await fetchProducts(id);

  return {
    title: product?.title,
    description: product?.description,
    keywords: product?.tags,
    openGraph: {
      title: product?.title,
      description: product?.description,
      images: product?.images,
      tags: product?.tags,
      url: "http://localhost:3000/",
    },
    twitter: {
      title: product?.title,
      description: product?.description,
      creator: "Next Commerce",
      images: product?.images,
      card: "summary_large_image",
    },
  };
}

export default async function page({ params }: any) {
  const { id } = await params;
  const product = await fetchProducts(id);
  if (!product?.id) return notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <Image
              src={product?.images && product?.images[0]}
              alt={product?.title}
              className="w-full h-auto object-cover"
              width={800}
              height={800}
            />
          </div>

          {/* Info Section */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              {product?.title}
            </h1>

            <p className="text-gray-600 mt-4 leading-relaxed">
              {product?.description}
            </p>

            {/* Price + Stock */}
            <div className="flex items-center gap-6 mt-6">
              <p className="text-3xl font-bold text-green-600">
                ${product?.price}
              </p>

              <span className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded-full">
                {product?.availabilityStatus || "In Stock"}
              </span>
            </div>

            {/* Meta */}
            <div className="mt-8 space-y-3 text-sm text-gray-600">
              <p>
                <span className="font-medium">Brand:</span> {product?.brand}
              </p>

              <p>
                <span className="font-medium">Rating:</span> {product?.rating} /
                5
              </p>

              <p>
                <span className="font-medium">Stock:</span> {product?.stock}
              </p>

              <p>
                <span className="font-medium">Category:</span>{" "}
                {product?.category}
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition">
                Add to Cart
              </button>

              <button className="flex-1 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition">
                Wishlist
              </button>
            </div>
          </div>
        </div>

        {/* Extra Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow">
          <h2 className="text-2xl font-bold mb-4">Product Details</h2>

          <p className="text-gray-600 leading-relaxed">
            {product?.description}
          </p>
        </div>
      </div>
    </main>
  );
}
