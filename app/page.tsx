"use client";

import { useState } from "react";
import axios from "axios";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FeatureCardProps {
  title: string;
  image: string;
  text: string;
}

export default function Home() {
  const [longUrl, setLongUrl] = useState<string>("");
  const [shortURL, setShortURL] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const shortenURL = async () => {
    if (!longUrl) {
      alert("Please enter URL");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://tinybackend-production-38a6.up.railway.app/save",
        {
          longUrl: longUrl,
        }
      );

      setShortURL(response.data.shortURL);
    } catch (error) {
      console.log(error);
      alert("Error creating short URL");
    } finally {
      setLoading(false);
    }
  };

  const copyURL = () => {
    navigator.clipboard.writeText(shortURL);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-between gap-10 px-6 py-20 md:flex-row md:px-20">
        <div className="md:w-1/2">
          <h1 className="mb-8 text-5xl font-bold leading-tight md:text-6xl">
            URL Shortener, Branded Short Links & Analytics
          </h1>

          <p className="mb-5 text-xl leading-8 text-gray-300">
            Welcome to the original link shortener — simplifying the Internet
            through the power of the URL since 2002.
          </p>

          <p className="mb-8 text-xl leading-8 text-gray-300">
            You can use branded domains for fully custom links, track link
            analytics, and enjoy other powerful features.
          </p>

          <div className="mb-10 flex gap-5">
            <a
              href="/plans"
              className="rounded-lg bg-white px-8 py-4 font-semibold text-[#0056b3]"
            >
              View Plans
            </a>

            <a
              href="/signup"
              className="rounded-lg bg-[#19b6ff] px-8 py-4 font-semibold"
            >
              Create Free Account
            </a>
          </div>

          <h3 className="mb-4 text-2xl">Your Recent Links:</h3>

          <div className="rounded-lg bg-white p-5 text-gray-700">
            No links yet in your history
          </div>
        </div>

        {/* URL SHORTENER CARD */}
        <div className="md:w-1/2">
          <div className="rounded-2xl bg-white p-8 text-black shadow-xl">
            <div className="mb-6 flex gap-5">
              <button className="rounded-lg bg-[#0056b3] px-5 py-3 text-white">
                Shorten a Link
              </button>

              <button className="rounded-lg border px-5 py-3">
                Generate QR Code
              </button>
            </div>

            <label className="mb-2 block">Long URL</label>

            <input
              type="text"
              placeholder="Paste long URL here"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              className="mb-5 w-full rounded-lg border p-3"
            />

            <button
              onClick={shortenURL}
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-[#19b6ff] py-3 text-white"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-4 border-white border-t-transparent"></span>
                  Creating...
                </>
              ) : (
                "Shorten Link"
              )}
            </button>

            {shortURL && (
              <div className="mt-5">
                <label className="mb-2 block font-semibold">
                  Short URL
                </label>

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={shortURL}
                    readOnly
                    className="flex-1 rounded-lg border p-3 text-black"
                  />

                  <button
                    onClick={copyURL}
                    className="rounded-lg bg-[#0056b3] px-5 text-white"
                  >
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-20 md:px-20">
        <h2 className="mb-5 text-center text-4xl font-bold">
          Everything you need for smarter links
        </h2>

        <p className="mb-12 text-center text-gray-300">
          Create, manage and track your short links with powerful tools.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          <FeatureCard
            title="Bulk Short URLs"
            image="https://tinyurl.com/images/feature-3.webp"
            text="Create short and memorable links instantly."
          />

          <FeatureCard
            title="Detailed Link Analytics"
            image="https://tinyurl.com/images/feature-1.webp"
            text="Track clicks, locations and performance."
          />

          <FeatureCard
            title="Fully Branded Domains"
            image="https://tinyurl.com/images/feature-2.webp"
            text="Use custom domains for your brand."
          />
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="flex flex-col bg-white text-black md:flex-row">
        <video autoPlay muted loop className="md:w-1/2">
          <source
            src="https://tinyurl.com/images/overhauling/shortener-video.mp4"
            type="video/mp4"
          />
        </video>

        <div className="p-10 md:w-1/2">
          <h2 className="mb-5 text-4xl font-bold">
            Link Shortening Done Quick and Easy
          </h2>

          <p>
            Shorten links for social media, blogs, SMS, emails, ads, and
            almost anything both off- and online.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h1 className="mb-5 text-5xl font-bold">
          Ready for Shorter, Smarter Links?
        </h1>

        <p className="mb-8 text-gray-300">
          Transform a long link into a short, trackable one.
        </p>

        <a
          href="/signup"
          className="rounded-lg bg-[#19b6ff] px-10 py-4"
        >
          Create Free Account
        </a>
      </section>

      <Footer />
    </div>
  );
}

function FeatureCard({
  title,
  image,
  text,
}: FeatureCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 text-center text-black">
      <h3 className="mb-5 text-2xl font-bold">{title}</h3>

      <img
        src={image}
        alt={title}
        className="mb-5 h-40 w-full rounded-lg object-cover"
      />

      <p>{text}</p>
    </div>
  );
}