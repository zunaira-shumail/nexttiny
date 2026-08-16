import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Login() {
  return (
    <div className="min-h-screen bg-[#081c36] text-white">
      <Navbar />

      {/* Login Section */}
      <section className="flex min-h-[85vh] items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-2xl bg-white p-10 text-black shadow-2xl animate-[fadeUp_.8s_ease]">
          
          <h1 className="mb-3 text-center text-3xl font-bold text-[#0056b3]">
            Welcome Back
          </h1>

          <p className="mb-8 text-center text-gray-600">
            Log in to manage your TinyURL links.
          </p>

          <form>
            <label className="mb-2 block font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="mb-5 w-full rounded-lg border border-gray-300 p-4 text-base outline-none focus:border-[#19b6ff]"
              required
            />

            <label className="mb-2 block font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="mb-5 w-full rounded-lg border border-gray-300 p-4 text-base outline-none focus:border-[#19b6ff]"
              required
            />

            <div className="mb-6 flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <a
                href="#"
                className="text-[#0056b3]"
              >
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-green-600 py-4 text-lg text-white transition hover:bg-green-700"
            >
              Log In
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 text-center text-gray-500">
            <span>OR</span>
          </div>

          {/* Google Button */}
          <button
            type="button"
            className="w-full rounded-lg border border-gray-300 py-4 text-base text-black transition hover:bg-gray-100"
          >
            <i className="fa-brands fa-google mr-3 text-red-500"></i>
            Continue with Google
          </button>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <a
                href="/signup"
                className="font-semibold text-[#0056b3] hover:text-[#19b6ff]"
              >
                Create Account
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}