"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useAuthGuard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.replace("/auth/signin");
    }
  }, [router]);
}