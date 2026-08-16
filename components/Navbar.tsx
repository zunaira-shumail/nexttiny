import Link from "next/link";

function Navbar() {
  return (
    <header className="bg-[#0056b3]">
      <div className="flex items-center justify-between px-6 py-5 md:px-20">

        {/* Logo */}
        <div>
          <Link
            href="/"
            className="text-3xl font-bold text-white no-underline md:text-4xl"
          >
            TinyURL
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:block">
          <ul className="flex list-none gap-8">
            <li>
              <Link
                href="/"
                className="text-[17px] text-white transition hover:text-[#9ed8ff]"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/plans"
                className="text-[17px] text-white transition hover:text-[#9ed8ff]"
              >
                Plans
              </Link>
            </li>

            <li>
              <Link
                href="/blog"
                className="text-[17px] text-white transition hover:text-[#9ed8ff]"
              >
                Blog
              </Link>
            </li>

            <li>
              <Link
                href="/features"
                className="text-[17px] text-white transition hover:text-[#9ed8ff]"
              >
                Features
              </Link>
            </li>

            <li>
              <Link
                href="/domains"
                className="text-[17px] text-white transition hover:text-[#9ed8ff]"
              >
                Domains
              </Link>
            </li>
          </ul>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="font-semibold text-white no-underline"
          >
            Log In
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-[#19b6ff] px-5 py-2.5 text-white no-underline transition hover:bg-[#008fd6]"
          >
            Sign Up
          </Link>
        </div>

      </div>
    </header>
  );
}

export default Navbar;