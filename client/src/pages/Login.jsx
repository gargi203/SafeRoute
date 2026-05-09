import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {

  e.preventDefault();

  try {

    const { data } = await axios.post(
      "http://localhost:8000/api/auth/login",
      formData
    );

    // Save user locally
    localStorage.setItem(
      "saferoute-user",
      JSON.stringify(data)
    );

    // Redirect
    window.location.href = "/dashboard";

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Registration failed"
    );

  }

}
  return (
    <main className="min-h-screen bg-bg text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-bg2 border border-white/10 rounded-3xl p-10">

        <div className="text-center mb-10">

          <h1 className="font-syne text-4xl font-bold mb-3">
            Welcome Back
          </h1>

          <p className="text-muted">
            Login to continue using SafeRoute
          </p>

        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          <div>
            <label className="block mb-2 text-sm text-muted">
              Email
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-muted">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-card border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-accent hover:opacity-90 transition py-3 rounded-xl font-semibold"
          >
            Login
          </button>

        </form>

        <p className="text-muted text-sm text-center mt-8">

          Don’t have an account?{" "}

          <Link
            to="/register"
            className="text-accent hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </main>
  );
}