import Wrapper from "@/components/Wrapper";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <section>
      <Wrapper>
        <main className="h-screen bg-linear-to-b from-white to-gray-100 flex justify-center items-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900">
              Build Better Experiences with Next.js
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              A modern product demo application with routing, dynamic pages, and
              scalable architecture built using Next.js App Router.
            </p>

            <div className="mt-10 flex justify-center gap-4">
              <a
                href="/products"
                className="px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-800 transition"
              >
                View Products
              </a>

              <a
                href="/about"
                className="px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </main>
      </Wrapper>
    </section>
  );
}
