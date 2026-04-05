"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleShorten = async () => {
    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/shorten`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ originalUrl: url }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setShortUrl(data.shortUrl);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-gray-900 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          URL Shortener 🚀
        </h1>

        <input
          type="text"
          placeholder="Enter long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none"
        />

        <button
          onClick={handleShorten}
          disabled={loading}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? "Processing..." : "Shorten"}
        </button>

        {error && (
          <p className="mt-4 text-red-400 text-center">{error}</p>
        )}

        {shortUrl && (
          <div className="mt-6 text-center">
            <p className="text-gray-400">Short URL:</p>
            <a
              href={shortUrl}
              target="_blank"
              className="text-blue-400 underline break-all"
            >
              {shortUrl}
            </a>

            <button
              onClick={copyToClipboard}
              className="mt-3 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
            >
              Copy
            </button>
          </div>
        )}
      </div>
    </main>
  );
}