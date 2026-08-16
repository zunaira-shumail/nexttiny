import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

interface Blog {
  image: string;
  category: string;
  title: string;
  text: string;
}

const blogs: Blog[] = [
  {
    image:
      "https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_What-Is-Social-Media-Monitoring_-Examples-and-Top-Tools-2048x876.webp",
    category: "Analytics & Performance Insights",
    title: "What Is Social Media Monitoring? Examples and Top Tools",
    text:
      "In this blog post, we will discuss social media monitoring, unpack its significance, and explain how it can help your business.",
  },

  {
    image:
      "https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_What-Is-Performance-Marketing_-Getting-Started-2048x878.webp",
    category: "Analytics & Performance Insights",
    title: "What Is Performance Marketing? Getting Started",
    text:
      "In this blog, we’ll explore the benefits and potential challenges of performance marketing, and provide actionable tips.",
  },

  {
    image:
      "https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_What-Is-Link-Management_-Top-Three-Use-Cases-and-Five-Best-Tools-2048x878.webp",
    category: "Link Management",
    title:
      "What Is Link Management? Top Three Use Cases and Five Best Tools",
    text:
      "Whether you’re a seasoned digital marketer, an SEO specialist, or a business owner navigating the online world.",
  },

  {
    image:
      "https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_What-Is-Audience-Segmentation_-Types-and-Tips-2048x878.webp",
    category: "Link Management",
    title: "What Is Audience Segmentation? Types and Tips",
    text:
      "In this post, we’ll explore different types of audience segmentation and useful tips.",
  },

  {
    image:
      "https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_Website-Visitor-Tracking-Top-Five-Tools-and-How-To-Get-Started-2048x878.webp",
    category: "Analytics & Performance Insights",
    title:
      "Website Visitor Tracking: Top Five Tools and How To Get Started",
    text:
      "We’ve zeroed in on the top five tools that make online visitor tracking easy.",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* HERO FEATURED BLOG */}
      <section className="px-6 py-20 md:px-20">
        <div className="flex flex-col items-center gap-12 md:flex-row">
          {/* LEFT */}
          <div className="md:w-1/2">
            <p className="mb-5 font-semibold text-[#19b6ff]">
              Link Management
            </p>

            <h1 className="mb-6 text-5xl font-bold leading-tight">
              What Is URL Masking? Pros and Cons and When To Consider It
            </h1>

            <p className="mb-8 text-lg leading-8 text-gray-300">
              URL masking is a standard web practice used by many reputable
              businesses. Let’s clarify what URL masking is, how it works,
              and when it might be a valuable tool for your website.
            </p>

            <a
              href="#"
              className="inline-block rounded-lg bg-[#19b6ff] px-8 py-3 font-semibold text-white transition hover:bg-[#008fd6]"
            >
              Learn More →
            </a>
          </div>

          {/* RIGHT IMAGE */}
          <div className="md:w-1/2">
            <img
              src="https://tinyurl.com/blog/wp-content/uploads/2025/03/Hero_What-Is-URL-Masking_-Pros-and-Cons-and-When-To-Consider-It-2048x878.webp"
              alt="URL Masking"
              className="w-full rounded-2xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* BLOG CARDS */}
      <section className="px-6 py-16 md:px-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white text-black shadow-xl transition hover:-translate-y-3"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="h-72 w-full object-cover"
              />

              <div className="p-8">
                <p className="mb-3 font-semibold text-[#0056b3]">
                  {blog.category}
                </p>

                <h2 className="mb-5 text-2xl font-bold">
                  {blog.title}
                </h2>

                <p className="mb-6 leading-7 text-gray-600">
                  {blog.text}
                </p>

                <a
                  href="#"
                  className="font-semibold text-[#0056b3]"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PAGINATION */}
      <div className="flex justify-center gap-4 py-10">
        <button className="rounded bg-[#0056b3] px-5 py-2">
          Page1
        </button>

        <button className="rounded border px-5 py-2">
          Page2
        </button>

        <button className="rounded border px-5 py-2">
          Page3
        </button>

        <span className="px-5 py-2">...</span>

        <button className="rounded border px-5 py-2">
          Page11
        </button>
      </div>

      {/* CTA */}
      <section className="bg-[#071b32] px-6 py-20 text-center">
        <h1 className="mb-6 text-5xl font-bold">
          Ready for shorter, smarter links?
        </h1>

        <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-300">
          Transform a long link into a short, trackable one using our
          platform. Create a free account or subscribe to one of the paid
          plans.
        </p>

        <button className="rounded-lg bg-[#19b6ff] px-8 py-4 font-semibold">
          Create Free Account
        </button>
      </section>

      <Footer />
    </div>
  );
}