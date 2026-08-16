import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface Feature {
  icon: string;
  title: string;
  text: string;
}

interface Stat {
  number: string;
  title: string;
}

const features: Feature[] = [
  {
    icon: "🔗",
    title: "URL Shortening",
    text: "Create clean and short links instantly.",
  },
  {
    icon: "▣",
    title: "QR Codes",
    text: "Generate beautiful QR codes for your links.",
  },
  {
    icon: "📈",
    title: "Analytics",
    text: "Track clicks, countries and devices.",
  },
  {
    icon: "🌐",
    title: "Custom Domains",
    text: "Use your own branded domain.",
  },
  {
    icon: "🛡️",
    title: "Secure Links",
    text: "Protect your links with security.",
  },
  {
    icon: "👥",
    title: "Team Collaboration",
    text: "Invite team members and manage links together.",
  },
];

const stats: Stat[] = [
  {
    number: "10M+",
    title: "Links Created",
  },
  {
    number: "500K+",
    title: "Active Users",
  },
  {
    number: "99.9%",
    title: "Uptime",
  },
  {
    number: "150+",
    title: "Countries Served",
  },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* Hero */}
      <section className="px-5 py-24 text-center">
        <h1 className="mb-5 text-5xl font-bold md:text-6xl">
          Powerful Features For Everyone
        </h1>

        <p className="text-xl text-gray-300">
          Everything you need to shorten, manage and track your links.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 gap-8 px-6 py-16 md:grid-cols-2 md:px-20 lg:grid-cols-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-8 text-center text-black shadow-xl transition duration-300 hover:-translate-y-3"
          >
            <div className="mb-5 text-5xl text-[#19b6ff]">
              {item.icon}
            </div>

            <h2 className="mb-4 text-2xl font-bold">
              {item.title}
            </h2>

            <p className="leading-7 text-gray-600">
              {item.text}
            </p>
          </div>
        ))}
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-6 bg-[#0b2347] px-6 py-20 md:grid-cols-2 md:px-20 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl bg-white p-8 text-center text-black transition hover:-translate-y-3"
          >
            <h2 className="mb-3 text-5xl font-bold text-[#0056b3]">
              {item.number}
            </h2>

            <p className="text-lg text-gray-600">
              {item.title}
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="px-5 py-24 text-center">
        <h1 className="mb-5 text-5xl font-bold">
          Ready to Start Shortening Your Links?
        </h1>

        <p className="mx-auto mb-10 max-w-3xl text-xl leading-8 text-gray-300">
          Create professional short links, QR Codes and track analytics in
          seconds.
        </p>

        <div className="flex flex-col justify-center gap-5 md:flex-row">
          <a
            href="/signup"
            className="rounded-lg bg-[#19b6ff] px-8 py-4 font-semibold text-white hover:bg-[#0099e6]"
          >
            Create Free Account
          </a>

          <a
            href="/plans"
            className="rounded-lg border-2 border-white px-8 py-4 font-semibold text-white hover:bg-white hover:text-[#0056b3]"
          >
            View Plans
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}