"use client";

import ProtectedRoute from "@/components/protectedRoutes";
import { Button } from "@/components/ui/button";
import useAuthGuard from "@/lib/useAuthGaurd";
import { User } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  // const [isAuthenticated, setIsAuthenticated] = useState(false);

  // // useAuthGuard();

  // useEffect(() => {
  //   const token = localStorage.getItem("access_token");

  //   if (token) {
  //     setIsAuthenticated(true);
  //   } else {
  //     setIsAuthenticated(false);
  //   }
  // }, []);

  // const handleLogout = () => {
  //   localStorage.removeItem("access_token");
  //   localStorage.removeItem("refresh_token");
  //   localStorage.removeItem("session_id");

  //   setIsAuthenticated(false);
  //   router.replace("/auth/signin");
  // };

  return (
    <>
      <ProtectedRoute>
        {/* <div className="w-full bg-amber-100 flex justify-end items-center p-5 gap-5">

          <User size={28} onClick={()=>router.push("/profile")}/>
          {isAuthenticated ? (
            <Button onClick={handleLogout} className="p-5">
              Logout
            </Button>
          ) : (
            <Button onClick={() => router.push("/auth/signin")}>Login</Button>
          )}
          
        </div> */}
        <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black">
          <div className="flex flex-col items-center gap-4">
            <Image
              className="dark:invert"
              src="/strangerTOP.jpg"
              alt="Next.js logo"
              width={1000}
              height={100}
              priority
            />
          </div>
        </div>
      </ProtectedRoute>
    </>
  );
}
