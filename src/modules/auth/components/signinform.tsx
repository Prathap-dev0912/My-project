"use client";

import z from "zod";
import Link from "next/link";
import { Form } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../store/useAuthstore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginValues } from "../schema/auth.schema";

interface SignInFormProps {
  onSubmit?: (data: LoginValues) => void;
  isLoading?: boolean;
  error?: string | undefined;
}

const SignInForm = ({ onSubmit, isLoading, error }: SignInFormProps) => {
  const router = useRouter();
  const { email } = useAuthStore();
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: email || "",
    },
  });

  const handleSubmit = (data: LoginValues) => {
    if (onSubmit) {
      onSubmit(data);
    } else {
      console.log("Form Data:", data);
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white p-6  space-y-5">
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
        <label htmlFor="">Please enter your registered email address.</label>
        <Input
          type="email"
          {...form.register("email")}
          placeholder="Email address"
          className="mt-3"
        />

        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        
        <Button
          type="submit"
          className="w-full bg-blue-400 hover:bg-purple-400-foreground h-10 mt-2"
        >
          Send Verification Code
        </Button>

        <div className="text-center text-sm text-gray-600">
          Don't have an account yet?{" "}
          <Link
            href="/auth/signup"
            className="text-purple-bg-purple-400 hover:underline"
          >
            Sign up
          </Link>
        </div>
        
      </form>
    </div>
  );
};

export default SignInForm;
