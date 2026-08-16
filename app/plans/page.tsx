import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface Plan {
  title: string;
  price: string;
  duration: string;
  popular?: boolean;
  features: string[];
  button: string;
}

const plans: Plan[] = [
  {
    title: "Free",
    price: "$0",
    duration: "Forever",
    features: [
      "5 Short Links",
      "Basic QR Codes",
      "Basic Analytics",
      "Community Support",
    ],
    button: "Get Started",
  },

  {
    title: "Pro",
    price: "$9.99",
    duration: "Per Month",
    popular: true,
    features: [
      "Unlimited Links",
      "Unlimited QR Codes",
      "Advanced Analytics",
      "Custom Domains",
      "Priority Support",
    ],
    button: "Start Free Trial",
  },

  {
    title: "Business",
    price: "$49",
    duration: "Per Month",
    features: [
      "Everything in Pro",
      "Team Members",
      "API Access",
      "Dedicated Support",
    ],
    button: "Contact Sales",
  },
];

const compare: string[][] = [
  ["Short Links", "5", "Unlimited", "Unlimited"],
  ["QR Codes", "Basic", "Unlimited", "Unlimited"],
  ["Analytics", "Basic", "Advanced", "Advanced"],
  ["Custom Domain", "❌", "✔", "✔"],
  ["API Access", "❌", "❌", "✔"],
];

export default function Plans() {
  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* Hero */}
      <section className="px-5 py-24 text-center">
        <h1 className="mb-5 text-5xl font-bold md:text-6xl">
          Choose Your Perfect Plan
        </h1>

        <p className="text-xl text-gray-300">
          Compare all TinyURL plans and choose the best option for your
          business.
        </p>
      </section>

      {/* Pricing Cards */}
      <section className="grid grid-cols-1 gap-8 px-6 py-16 md:grid-cols-3 md:px-20">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-2xl bg-white p-8 text-center text-black shadow-xl transition hover:-translate-y-3 ${
              plan.popular ? "border-4 border-[#19b6ff]" : ""
            }`}
          >
            {plan.popular && (
              <span className="absolute left-1/2 -top-4 -translate-x-1/2 rounded-full bg-[#19b6ff] px-5 py-2 text-sm text-white">
                Most Popular
              </span>
            )}

            <h2 className="mb-3 text-3xl font-bold">
              {plan.title}
            </h2>

            <h1 className="mb-3 text-5xl font-bold text-[#0056b3]">
              {plan.price}
            </h1>

            <p className="mb-6 text-gray-600">
              {plan.duration}
            </p>

            <ul className="mb-8 space-y-4 text-left">
              {plan.features.map((item, i) => (
                <li key={i}>
                  <span className="mr-2 text-green-500">✔</span>
                  {item}
                </li>
              ))}
            </ul>

            <button className="w-full rounded-lg bg-[#20b44d] py-4 text-white hover:bg-[#18893b]">
              {plan.button}
            </button>
          </div>
        ))}
      </section>

      {/* Compare */}
      <section className="px-6 py-20 md:px-20">
        <h2 className="mb-10 text-center text-4xl font-bold">
          Compare Features
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full overflow-hidden rounded-xl bg-white text-black">
            <thead className="bg-[#0056b3] text-white">
              <tr>
                <th className="p-5">Features</th>
                <th className="p-5">Free</th>
                <th className="p-5">Pro</th>
                <th className="p-5">Business</th>
              </tr>
            </thead>

            <tbody>
              {compare.map((row, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100"
                >
                  {row.map((data, i) => (
                    <td key={i} className="p-5 text-center">
                      {data}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Video Section */}
      <section className="mt-10 bg-white">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-[55%]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-130 w-full object-cover"
            >
              <source
                src="https://tinyurl.com/images/overhauling/user-highlight-video.mp4"
                type="video/mp4"
              />
            </video>
          </div>

          <div className="flex flex-col justify-center bg-linear-to-br from-[#0088c7] to-[#005f9c] p-10 md:w-[45%] md:p-16">
            <h1 className="mb-8 text-4xl font-bold">
              The URL Shortener Trusted by 4,344,393 Users
            </h1>

            <p className="mb-8 text-xl leading-8">
              TinyURL has created billions of short links for marketers,
              influencers, small business owners, and large businesses.
            </p>

            <div className="flex flex-wrap gap-5">
              <a className="rounded-lg bg-white px-7 py-4 font-semibold text-[#005f9c]">
                Create Free Account
              </a>

              <a className="rounded-lg bg-[#071b32] px-7 py-4 font-semibold">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071b32] px-5 py-20 text-center">
        <h1 className="mb-5 text-5xl font-bold">
          Ready for Shorter, Smarter Links?
        </h1>

        <p className="mb-8 text-lg text-gray-300">
          Transform a long link into a short, trackable one using our
          platform.
        </p>

        <a className="rounded-lg bg-[#19b6ff] px-8 py-4 font-semibold">
          Create Free Account
        </a>
      </section>

      <Footer />
    </div>
  );
}