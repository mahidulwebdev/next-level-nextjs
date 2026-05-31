import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "About",
};

export default function About() {
  return (
    <main className="min-h-screen bg-linear-to-b from-white to-gray-100 flex justify-center items-center">
      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900">About Us</h1>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
          We are a modern full-stack development team focused on building
          scalable, high-performance web applications using Next.js, React, and
          backend technologies.
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-lg">Fast</h3>
            <p className="text-gray-600 mt-2">
              Optimized performance with server-side rendering.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-lg">Scalable</h3>
            <p className="text-gray-600 mt-2">
              Built for large-scale applications and growth.
            </p>
          </div>

          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold text-lg">Modern</h3>
            <p className="text-gray-600 mt-2">
              Using latest web standards and best practices.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
