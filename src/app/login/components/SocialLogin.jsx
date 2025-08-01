"use client";
import { FaGithub } from "react-icons/fa6";
import { FaGoogle } from "react-icons/fa";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";

export default function SocialLogin() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const handleSocialLogin = async (providerName) => {
    setIsLoading(true);
    try {
      const result = await signIn(providerName, { 
        callbackUrl: "/",
        redirect: false 
      });
      
      if (result?.error) {
        toast.error(`Failed to sign in with ${providerName}`);
      } else if (result?.ok) {
        toast.success(`Successfully signed in with ${providerName}!`);
        router.push("/");
        router.refresh();
      }
    } catch (error) {
      console.error("Social login error:", error);
      toast.error(`Failed to sign in with ${providerName}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
      toast.success("Successfully logged in!");
    }
  }, [status, router]);

  return (
    <div className="flex justify-center gap-8">
      <button
        onClick={() => handleSocialLogin("google")}
        disabled={isLoading}
        className={`bg-slate-200 rounded-full p-3 transition-all hover:bg-slate-300 ${
          isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
        aria-label="Sign in with Google"
      >
        <FaGoogle className="text-xl" />
      </button>
      <button
        onClick={() => handleSocialLogin("github")}
        disabled={isLoading}
        className={`bg-slate-200 rounded-full p-3 transition-all hover:bg-slate-300 ${
          isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
        aria-label="Sign in with GitHub"
      >
        <FaGithub className="text-xl" />
      </button>
    </div>
  );
}