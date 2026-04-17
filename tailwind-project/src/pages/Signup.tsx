import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    fname: "",
    email: "",
    mobile: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  if (
    !form.fname ||
    !form.email ||
    !form.mobile ||
    !form.role ||
    !form.password ||
    !form.confirmPassword
  ) {
    alert("All fields are required");
    return;
  }

  if (!isValidEmail) {
    alert("Please enter a valid email");
    return;
  }

  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/api/v1/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fname: form.fname,
        email: form.email,
        mobile: form.mobile,
        role: form.role,
        password: form.password,
      }),
    });

    if (!res.ok) {
      const err = await res.json();
      alert(err.detail || "Registration failed ❌");
      return;
    }

    alert("Account Created ✅");

    setForm({
      fname: "",
      email: "",
      mobile: "",
      role: "",
      password: "",
      confirmPassword: "",
    });

  } catch (error) {
    console.error(error);
    alert("Server error ❌");
  }
};
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-blue-300 p-6">
      
      <div className="grid md:grid-cols-2 bg-white max-w-5xl w-full shadow-lg rounded-xl overflow-hidden">

        {/* LEFT PANEL */}
        <div className="flex flex-col justify-center p-8 bg-gradient-to-r from-blue-400 to-blue-500 text-white">
          <h2 className="text-2xl font-bold mb-4">Create Your Account</h2>
          <p className="text-sm text-blue-100">
            Join us today! Fast & secure registration.
          </p>
        </div>

        {/* RIGHT FORM */}
        <form onSubmit={handleSubmit} className="p-8 w-full">
          
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">
            Register
          </h1>

          <div className="space-y-4">

            {/* Name */}
            <input
              name="fname"
              value={form.fname}
              onChange={handleChange}
              placeholder="Full Name"
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            />

            {/* Mobile */}
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            />

            {/* Role */}
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>

            {/* Password */}
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            />

            {/* Confirm Password */}
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="bg-gray-100 w-full px-4 py-2 rounded-md border focus:border-blue-500 outline-none"
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-md"
          >
            Sign up
          </button>

          {/* Login link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}