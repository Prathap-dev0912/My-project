"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SignUpForm from "../components/signupform";
import useSignUp from "../hooks/useSignup";
import { toast } from "sonner";
import { useAuthStore } from "../store/useAuthstore";
import { setSessionStorage } from "@/lib/storage";

const SignUpPage = () => {
  const router = useRouter();

  const { mutate: signUp, isPending: isSignUpPending } = useSignUp();

  const [error, setError] = useState<string | undefined>(undefined);
  const { updateProfile } = useAuthStore();
  const { clearEmail } = useAuthStore();

  const handleSignUp = (data: any) => {
    signUp(data, {
      onSuccess: (response) => {
        console.log("Signup successful:", response);
        updateProfile({
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
        });
        setSessionStorage("email", data.email);

        clearEmail();

      toast.success(response.message || "OTP sent!");

      router.push("/auth/verify-otp?type=signup");
      },
      onError: (error: any) => {
        console.error("Signup failed:", error);
        setError(
          error?.response?.data?.message || "Signup failed. Please try again.",
        );
      },
    });
    console.log("Signup Data:", data);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center ">
      <Image
        src="/background-img.png" // put your image in public folder
        alt="background"
        fill
        priority
        className="object-cover"
      />
      <div className="mt-6 flex flex-col  items-center z-10 bg-white p-3 rounded-2xl">
        <div className="mb-3">
          <h1 className="text-3xl font-bold">Sign Up</h1>
        </div>
        <div className="mt-5 relative">
          <h1 className="text-2xl font-semibold ">Login to your account</h1>
        </div>

        <div className="mt-6 w-full flex flex-col items-center">
          <SignUpForm
            onSubmit={handleSignUp}
            isLoading={isSignUpPending}
            error={error}
          />
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
