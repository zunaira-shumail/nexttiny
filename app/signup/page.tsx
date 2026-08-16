import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function Signup() {
  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* Signup Section */}
      <section className="flex min-h-[85vh] items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 text-black shadow-2xl">

          <h1 className="mb-3 text-center text-3xl font-bold text-[#0056b3]">
            Create Your Account
          </h1>

          <p className="mb-8 text-center text-gray-600">
            Start shortening links in just a few seconds.
          </p>

          <form>

            {/* Full Name */}
            <label className="mb-2 block font-semibold">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              required
              className="mb-5 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-[#19b6ff]"
            />

            {/* Email */}
            <label className="mb-2 block font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="mb-5 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-[#19b6ff]"
            />

            {/* Password */}
            <label className="mb-2 block font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              required
              className="mb-5 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-[#19b6ff]"
            />

            {/* Confirm Password */}
            <label className="mb-2 block font-semibold">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              required
              className="mb-6 w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-[#19b6ff]"
            />

            {/* Create Account */}
            <button
              type="submit"
              className="w-full rounded-lg bg-green-600 py-4 text-lg font-semibold text-white transition hover:bg-green-700"
            >
              Create Account
            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4 text-gray-400">
            <div className="h-px flex-1 bg-gray-300"></div>
            <span>OR</span>
            <div className="h-px flex-1 bg-gray-300"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full rounded-lg border border-gray-300 py-4 text-black transition hover:bg-gray-100"
          >
            <span className="mr-3 text-red-500">G</span>
            Continue with Google
          </button>

          {/* Login */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#0056b3] hover:text-[#19b6ff]"
              >
                Log In
              </Link>
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}