import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ✅ FIX: handleChange added
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ LOGIN API CALL
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:8000/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.detail || "Login failed ❌");
        return;
      }

      // ✅ store logged user
      localStorage.setItem("currentUser", JSON.stringify(data.user));

      alert("Login Successful ✅");

      navigate("/Userlist");

    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-col items-center justify-center py-6 px-4">
      
      <div className="max-w-md w-full border border-gray-300 p-8 rounded-xl bg-gray-200">
        
        {/* ICON */}
        <div className="text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-gray-300 flex items-center justify-center">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12 text-gray-600"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" />
            </svg>

          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-4">

          {/* EMAIL */}
          <div className="relative flex items-center">
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full text-sm text-slate-900 bg-white border-2 border-transparent focus:border-[#1E2772] pl-4 pr-8 py-3 rounded-md outline-none"
              placeholder="Enter email"
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-400 absolute right-3"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v1h20v-1c0-3.3-6.7-5-10-5z"/>
            </svg>
          </div>

          {/* PASSWORD */}
          <div className="relative flex items-center">
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full text-sm text-slate-900 bg-white border-2 border-transparent focus:border-[#1E2772] pl-4 pr-8 py-3 rounded-md outline-none"
              placeholder="Enter password"
            />

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-400 absolute right-3 cursor-pointer"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>

          {/* OPTIONS */}
          <div className="flex justify-between items-center mt-2 text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" />
              Remember me
            </label>

            <span className="text-[#1E2772] hover:underline cursor-pointer">
              Forgot Password?
            </span>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full mt-6 py-2.5 px-4 text-sm font-medium rounded-md text-white bg-blue-500 hover:bg-blue-600 transition"
          >
            Sign in
          </button>

          {/* SIGNUP LINK */}
          <p className="text-sm mt-6 text-center text-slate-600">
            Don't have an account?{" "}
            <Link
              to="/"
              className="text-blue-600 font-medium hover:underline"
            >
              Register here
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}