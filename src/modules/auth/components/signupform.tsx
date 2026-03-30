"use client";

import { z } from "zod";
import Link from "next/link";
import { Form } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpValues } from "../schema/auth.schema";
import { useAuthStore } from "../store/useAuthstore";

interface SignUpFormProps {
  onSubmit?: (data: SignUpValues) => void;
  isLoading?: boolean;
  error?: string;
}

const SignUpForm = ({ onSubmit, isLoading, error }: SignUpFormProps) => {
  const router = useRouter();
  const { email, firstName, lastName } = useAuthStore();

  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
    defaultValues: {
      email: email || "",
      firstName: firstName || "",
      lastName: lastName || "",
    },
  });

  const handleSubmit = (data: SignUpValues) => {
    if (onSubmit) {
      onSubmit(data);
      console.log("Form Data:", data);
    }
  };

  return (
    <div className="w-full max-w-md rounded-xl bg-white p-6  space-y-5">
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
        <label htmlFor="">What is your first name?</label>
        <Input {...form.register("firstName")} placeholder="first name" />
        <label htmlFor="">Your last name?</label>
        <Input
          type="text"
          {...form.register("lastName")}
          placeholder="last name"
        />
        <label htmlFor="">Your email address?</label>
        <Input
          type="email"
          {...form.register("email")}
          placeholder="Email address"
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        <Button
          type="submit"
          className="w-full bg-red-400 hover:bg-red-400-foreground h-10 mt-2"
        >
          Send Verification Code
        </Button>

        <div className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="text-red-bg-red-400 hover:underline"
          >
            Sign in
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
