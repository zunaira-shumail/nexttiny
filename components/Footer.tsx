import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-[#041120] px-5 py-16 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">

        {/* Logo */}
        <div>
          <h2 className="mb-4 text-4xl font-bold">
            TinyURL
          </h2>

          <p className="leading-7 text-gray-400">
            Create short, powerful links and share them anywhere.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-semibold">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Home
            </Link>

            <Link
              href="/features"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Features
            </Link>

            <Link
              href="/domains"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Domains
            </Link>

            <Link
              href="/plans"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Plans
            </Link>

            <Link
              href="/blog"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Blog
            </Link>
          </div>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-5 text-xl font-semibold">
            Account
          </h3>

          <div className="flex flex-col gap-3">
            <Link
              href="/login"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="text-gray-300 transition hover:text-[#19b6ff]"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-semibold">
            Contact
          </h3>

          <p className="mb-3 text-gray-400">
            Email: support@tinyurl.com
          </p>

          <p className="text-gray-400">
            Phone: +92 300 1234567
          </p>
        </div>
      </div>

      <hr className="my-8 border-gray-700" />

      <p className="text-center text-gray-500">
        © 2026 TinyURL. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;