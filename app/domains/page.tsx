import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface UseItem {
  title: string;
  text: string;
  img: string;
}

interface FeatureItem {
  img: string;
  title: string;
  text: string;
}

interface FAQ {
  question: string;
  answer: string;
}

const uses: UseItem[] = [
  {
    title: "Register a Domain",
    text: "It's as easy as online shopping! Browse for available domains and click to purchase. After setup, you're ready to go.",
    img: "https://tinyurl.com/images/overhauling/domains/figure-2.webp",
  },
  {
    title: "Bring Your Own Domain",
    text: "Already have a domain? Connect it to TinyURL and start creating branded short links.",
    img: "https://tinyurl.com/images/overhauling/domains/figure-3.webp",
  },
  {
    title: "Bring Your Own Subdomain",
    text: "Connect your existing subdomain and create professional branded links for your business.",
    img: "https://tinyurl.com/images/overhauling/domains/figure-4.webp",
  },
];

const features: FeatureItem[] = [
  {
    img: "https://tinyurl.com/images/overhauling/domains/figure-5.webp",
    title: "Send Links Your Audiences Will Trust Enough To Click",
    text: "Branded links look more professional and help improve customer trust while increasing click-through rates.",
  },
  {
    img: "https://tinyurl.com/images/overhauling/domains/figure-6.webp",
    title: "Serve Short Links With Big Personality",
    text: "Create memorable branded links that match your company and improve brand recognition.",
  },
  {
    img: "https://tinyurl.com/images/overhauling/short-url-tracking/figure-7.webp",
    title: "Quick And Easy Configuration",
    text: "Connect your branded domains in minutes and start sharing trusted short links immediately.",
  },
];

const faqs: FAQ[] = [
  {
    question: "Can I connect my own domain?",
    answer: "Yes. Connect any domain after upgrading your plan.",
  },
  {
    question: "Do I need technical knowledge?",
    answer: "No. We provide easy DNS setup instructions.",
  },
  {
    question: "Can I remove my domain later?",
    answer:
      "Yes. You can disconnect or replace your custom domain anytime.",
  },
];

export default function Domains() {
  return (
    <div className="bg-[#f5f8fc] text-[#222]">
      <Navbar />

      {/* Hero */}
      <section className="flex flex-col items-center justify-between gap-10 bg-[#081c36] px-6 py-20 md:flex-row md:px-20">
        <div className="text-white md:w-1/2">
          <h1 className="mb-8 text-4xl font-bold leading-tight md:text-6xl">
            Custom Domains:
            <br />
            Your Links, Your Branding
          </h1>

          <p className="mb-5 text-xl leading-8 text-gray-300">
            Branded domains are used exclusively to create short, appealing,
            and informative links that put your branding or core message
            front-and-center.
          </p>

          <p className="mb-8 text-xl leading-8 text-gray-300">
            TinyURL subscribers can purchase domains directly through our
            platform. Try it now!
          </p>

          <button className="rounded-lg bg-[#18b7ff] px-9 py-4 text-lg font-semibold hover:bg-[#0096d6]">
            Get Started
          </button>
        </div>

        <div className="md:w-1/2">
          <img
            src="https://tinyurl.com/images/overhauling/domains/figure-1.webp"
            alt="Domain"
            className="w-full max-w-xl"
          />
        </div>
      </section>

      {/* Uses */}
      <section className="bg-white px-6 py-20 text-center md:px-20">
        <h2 className="mb-14 text-4xl font-bold">
          How You Can Use Branded Domains on TinyURL
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {uses.map((item, index) => (
            <div key={index}>
              <h3 className="mb-5 text-3xl font-semibold">
                {item.title}
              </h3>

              <p className="mb-8 text-lg leading-7 text-gray-600">
                {item.text}
              </p>

              <img
                src={item.img}
                alt={item.title}
                className="mx-auto w-56"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Video Section */}
      <section className="my-16 flex flex-col md:flex-row">
        <div className="md:w-1/2">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-130 w-full object-cover"
          >
            <source
              src="https://tinyurl.com/images/overhauling/domains/video.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <div className="bg-[#0d8cc7] p-10 text-white md:w-1/2 md:p-20">
          <h2 className="mb-6 text-4xl font-bold leading-tight">
            Get the First Year Free for Certain Domains
          </h2>

          <p className="mb-5 text-lg leading-8">
            To get you started, we've set things up to offer you the first
            year free for certain domains with the .life, .live and .info
            TLDs.
          </p>

          <p className="mb-8 text-lg">
            Standard billing applies after the free year has lapsed.
          </p>

          <div className="flex gap-5">
            <button className="rounded-lg bg-white px-8 py-4 font-semibold text-black">
              View Plans
            </button>

            <button className="rounded-lg bg-black px-8 py-4 font-semibold text-white">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 py-20 md:px-20">
        <h2 className="mb-16 text-center text-4xl font-bold">
          Why Choose TinyURL Branded Domains?
        </h2>

        {features.map((item, index) => (
          <div
            key={index}
            className={`mb-20 flex flex-col items-center gap-10 md:flex-row ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="md:w-1/2"
            />

            <div className="md:w-1/2">
              <h3 className="mb-5 text-3xl font-bold">
                {item.title}
              </h3>

              <p className="text-lg leading-8 text-gray-600">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* FAQ */}
      <section className="bg-[#eef7fc] px-5 py-20">
        <h2 className="mb-12 text-center text-4xl font-bold text-[#012C4B]">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="mx-auto mb-5 max-w-4xl rounded-xl bg-white p-6 shadow"
          >
            <h3 className="text-xl font-bold text-[#012C4B]">
              {faq.question}
            </h3>

            <p className="mt-3 text-gray-600">
              {faq.answer}
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="bg-[#071b32] px-5 py-20 text-center text-white">
        <h1 className="mb-5 text-5xl font-bold">
          Ready for Shorter, Smarter Links?
        </h1>

        <p className="mb-8 text-lg text-gray-300">
          Transform a long link into a short, trackable one using our
          platform.
        </p>

        <button className="rounded-lg bg-[#19b6ff] px-9 py-4 font-semibold">
          Create Free Account
        </button>
      </section>

      <Footer />
    </div>
  );
}