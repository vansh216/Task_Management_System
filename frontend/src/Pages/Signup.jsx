import { useState } from "react";
import { useForm } from "react-hook-form"
import { useNavigate, Link } from "react-router-dom";
import Blobs from "../Components/Blobs";
  import api from "../api";

export default function SignUp() {


  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();



  // const [name,     setName]     = useState("");
  // const [email,    setEmail]    = useState("");
  // const [password, setPassword] = useState("");
  const navigate = useNavigate();




const handleRegister = async (data) => {
  try {
    await api.post("/user/signup", data, {
      headers: {
        'Accept': 'application/json'
      }
    });
    navigate("/signin");
  } catch (err) {
    console.error("Register failed", err.response?.data?.message);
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
          Get started
        </h1>
        <p className="text-white/50 text-sm mb-8">Create your free account today</p>




        <form onSubmit={handleSubmit(handleRegister)}>
             <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Full Name</label>
          <input
            {...register("name", { required: true, maxLength: 20 })}
            type="text"
            name="name"
            placeholder="vansh"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
          />
        </div>


           <div className="mb-4">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Email</label>
          <input
              {...register("email", { required: true, pattern: /^\S+@\S+$/i })} 
              name="email"
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
          />
        </div>


         <div className="mb-8">
          <label className="block text-xs font-semibold uppercase tracking-widest text-white/40 mb-2">Password</label>
          <input
          {...register("password", { required: true, maxLength: 20 })}
            type="password"
            name="password"
            placeholder="Min. 8 characters"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-white/25 transition-all duration-200"
          />
        </div> 


        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand to-purple text-dark font-bold text-sm tracking-wide hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer border-none"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Create Account →
        </button>



        </form>


        {/* Switch */}
        <p className="text-center mt-6 text-sm text-white/40">
          Already have an account?{" "}
          <Link to="/signin" className="text-brand font-semibold hover:underline">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}