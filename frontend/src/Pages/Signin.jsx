import { useState } from "react";
import { useForm } from "react-hook-form"
import api from "../api";
import { useNavigate, Link } from "react-router-dom";
import Blobs from "../Components/Blobs";



export default function SignIn() {
  
  const navigate = useNavigate();

 const {
    register,
    handleSubmit,
    formState: { error, isSubmitting, isSubmitted },
    watch,
    formState: { errors },
  } = useForm()
  

 

const handleLogin = async (data) => {
  try {
    await api.post("/user/signin", data, {
      headers: {
        'Accept': 'application/json'
      }
    });
    navigate("/home");
  } catch (err) {
    console.error("Login failed", err.response?.data?.message);
  }
};






  return (
    <div className="relative min-h-screen bg-dark flex items-center justify-center p-6">
      <Blobs />

      <div className="fade-up relative z-10 w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl px-10 py-12">

        {/* Brand */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-purple flex items-center justify-center text-xl">
            ⚡
          </div>
          <span className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
            TaskFlow
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
          Welcome back
        </h1>
        <p className="text-white/50 text-sm mb-8">Sign in to your workspace</p>


      <form onSubmit={handleSubmit(handleLogin )}>

          <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
            Email
          </label>
          <input
            type="email"
            {...register("email", { required: true })}
            name="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
          />
        </div>


         <div className="mb-8">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">
            Password
          </label>
          <input
            type="password"
            {...register("password", { required: true })}
            name="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
          />
        </div>


        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand to-purple text-dark font-bold text-sm tracking-wide hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer border-none"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Sign In →
        </button>
        {isSubmitting && (
          <div className="mt-4 text-blue-500 text-sm">
            Logging in...
          </div>
        ) }
      {isSubmitted && Object.keys(errors).length > 0 && (
  <div className="mt-4 text-red-500 text-sm">
    <p>Some fields are missing or invalid.</p>
  </div>
)}




      </form>
      
        

        {/* Switch */}
        <p className="text-center mt-6 text-sm text-white/40">
          Don't have an account?{" "}
          <Link to="/signup" className="text-brand font-semibold hover:underline">
            Create one
          </Link>
        </p>

      </div>
    </div>
  );
}