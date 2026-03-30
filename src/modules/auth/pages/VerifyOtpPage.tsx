"use client";

import VerifyOtpComponent from "../components/VerifyOtpComponent";
import { Edit } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import useVerifyOtp from "../hooks/useVerifyOtp";
import useSendOtp from "../hooks/useSendotp";
import { useForm } from "react-hook-form";
import { VerifyOtpForm, verifyOtpSchema } from "../schema/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { getSessionStorage } from "@/lib/storage";

const getRemainingTime = () => {
  const expiry = localStorage.getItem("otp_expiry");

  if (!expiry) return 0;

  const diff = new Date(expiry).getTime() - Date.now();
  return diff > 0 ? Math.floor(diff / 1000) : 0;
};

function VerifyOtpPage() {
  const router = useRouter();
  const params = useSearchParams();

  const email = getSessionStorage("email");

  const typeParam = params.get("type");
  const type: "login" | "signup" = typeParam === "login" ? "login" : "signup";

  const { mutate: verifyOtp, isPending: isVerifying } = useVerifyOtp();
  const { mutate: sendOtp } = useSendOtp();

  const [error, setError] = useState<string | undefined>();
  const [timer, setTimer] = useState(0);

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<VerifyOtpForm>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: { otp: "" },
    mode: "onChange",
  });

  // ✅ Protect OTP page (very important)
  useEffect(() => {
    const otpToken = localStorage.getItem("otp_token");

    if (!otpToken) {
      router.replace("/auth/signin");
    }
  }, [router]);

  useEffect(() => {
    setTimer(getRemainingTime());

    const interval = setInterval(() => {
      const remaining = getRemainingTime();
      setTimer(remaining);

      if (remaining <= 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const onSubmit = (values: VerifyOtpForm) => {
    if (isVerifying) return;

    const otpToken = localStorage.getItem("otp_token");

    if (!otpToken) {
      setError("Session expired. Please try again.");
      return;
    }

    verifyOtp(
      {
        otp: values.otp,
        token: otpToken,
        type,
      },
      {
        onSuccess: (response: any) => {
          localStorage.setItem("accessToken", response.accessToken);
          localStorage.setItem("refreshToken", response.refreshToken);
          localStorage.removeItem("otp_token");
          localStorage.removeItem("otp_expiry");

          toast.success("OTP verified successfully!");

          if (type === "signup") {
            router.replace("/auth/signin");
          } else {
            router.replace("/");
          }
        },

        onError: (error: any) => {
          const message = error?.response?.data?.message;

          if (message === "User already verified") {
            toast.info("Already verified. Redirecting...");

            router.replace(type === "login" ? "/" : "/auth/signin");
            return;
          }

          setError(message || "Invalid OTP. Please try again.");
        },
      },
    );
  };

  const handleResendOtp = () => {
    if (!email) return;

    sendOtp(email, {
      onSuccess: (response) => {
        toast.success("OTP resent successfully!");

        const { expiresAt } = response.data;

        localStorage.setItem("otp_expiry", expiresAt);
        setTimer(getRemainingTime());
      },
      onError: (error: any) => {
        setError(
          error?.response?.data?.message ||
            "Failed to resend OTP. Please try again.",
        );
      },
    });
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center">
      <Image
        src="/background-img.png"
        alt="background"
        fill
        priority
        className="object-cover"
      />

      <div className="mt-6 flex flex-col items-center z-10 bg-white p-4 rounded-2xl shadow-md">
        <div className="mt-5 w-full max-w-sm">
          <h1 className="text-2xl font-semibold">
            Have you received our email?
          </h1>

          <p className="text-xs mt-3 whitespace-pre-line">
            We've sent a One-Time Password (OTP) to your email address:{" "}
            {type !== "login" ? (
              <button
                onClick={() => router.back()}
                className="flex items-center cursor-pointer"
              >
                <strong>{email}</strong>
                <Edit className="ml-1 h-3 w-3 text-gray-500" />
              </button>
            ) : (
              <strong>{email}</strong>
            )}
          </p>
        </div>

        <VerifyOtpComponent
          control={control}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          isValid={isValid}
          isVerifying={isVerifying}
          error={error}
          timer={timer}
          onResend={handleResendOtp}
        />
      </div>
    </div>
  );
}

export default VerifyOtpPage;

export const dynamic = "force-dynamic";