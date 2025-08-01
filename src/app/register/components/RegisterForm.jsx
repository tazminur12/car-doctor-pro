"use client";
import React from "react";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaGoogle } from "react-icons/fa";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import registerUser from "@/app/actions/auth/registerUser";
import SocialLogin from "@/app/login/components/SocialLogin";

export default function RegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    
    if (!name || !email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setIsLoading(true);
    const loadingToast = toast.loading("Creating account...");
    try {
      const result = await registerUser({ name, email, password });
      
      // Dismiss the loading toast
      toast.dismiss(loadingToast);
      
      if (result) {
        toast.success("Account created successfully!");
        
        // Automatically sign in the user after registration
        const signInResult = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });
        
        if (signInResult?.ok) {
          toast.success("Welcome! You are now logged in.");
          router.push("/");
          router.refresh();
        } else {
          toast.error("Account created but login failed. Please try logging in.");
          router.push("/login");
        }
      } else {
        toast.error("Registration failed. Email might already be in use.");
      }
    } catch (error) {
      // Dismiss the loading toast on error
      toast.dismiss(loadingToast);
      console.error("Registration error:", error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-8">
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text  font-bold">Name</span>
        </div>
        <input
          type="text"
          placeholder="Type here"
          className="input input-bordered w-full"
          name="name"
        />
      </label>
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text  font-bold">Email</span>
        </div>
        <input
          type="text"
          name="email"
          placeholder="Type here"
          className="input input-bordered w-full"
        />
      </label>
      <label className="form-control w-full">
        <div className="label w-full">
          <span className="label-text font-bold">Password</span>
        </div>
        <input
          type="password"
          name="password"
          placeholder="Type here"
          className="input input-bordered w-full"
        />
      </label>
      <button 
        type="submit"
        disabled={isLoading}
        className={`w-full h-12 text-white font-bold transition-all ${
          isLoading 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-orange-500 hover:bg-orange-600'
        }`}
      >
        {isLoading ? 'Creating Account...' : 'Sign Up'}
      </button>
      <p className="text-center">Or Sign In with</p>
      <SocialLogin />
      <p className="text-center">
        Don't Have an account?{" "}
        <Link href="/login" className="text-orange-500 font-bold">
          Login
        </Link>
      </p>
    </form>
  );
}