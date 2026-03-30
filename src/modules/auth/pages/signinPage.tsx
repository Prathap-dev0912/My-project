"use client";

import Image from "next/image";
import SignInForm from "../components/signinform";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import useSignin from "../hooks/useSignin";
import { useAuthStore } from "../store/useAuthstore";
import { setSessionStorage } from "@/lib/storage";
import { toast } from "sonner";

const SignInPage = () => {
  const router = useRouter();
  const { mutate: signIn, isPending: isSigningIn } = useSignin();
  const [error, setError] = useState<string | undefined>(undefined);
  const { updateProfile } = useAuthStore();

  const handleSignIn = (data: any) => {
    signIn(data, {
      onSuccess: (response) => {
        updateProfile({
          email: data.email,
        });
       setSessionStorage("email", data.email);

      toast.success(response.message || "OTP sent!");

      router.push("/auth/verify-otp?type=login");
      },
      onError: (error: any) => {
        const message =
        error?.response?.data?.message || "User not found";

      setError(message);
      },
    });

    console.log("Signin Data:", data);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center ">
      <Image
        src="/background-img.png"
        alt="background"
        fill
        priority
        className="object-cover"
      />

      <div className="mt-6 flex flex-col  items-center z-10 bg-white p-3 rounded-2xl">
        <div className="mb-3">
          <h1 className="text-2xl font-bold">Sign In</h1>
        </div>
        <div className="z-10">
          <h1 className="text-2xl font-semibold ">Login to your account</h1>
        </div>
        <div className="">
          <SignInForm
            onSubmit={handleSignIn}
            isLoading={isSigningIn}
            error={error}
          />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
