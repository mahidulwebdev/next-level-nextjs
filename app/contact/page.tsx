import { Metadata } from "next";

export const metadata: Metadata = {
  title:"Contact"
}


export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-20 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 text-center">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mt-4">
          We usually respond within 24 hours.
        </p>

        <form className="mt-10 bg-white p-8 rounded-2xl shadow space-y-5">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Message</label>
            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full mt-2 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}
