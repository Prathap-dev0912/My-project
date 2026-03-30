"use client";
import { User } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { useRouter } from 'next/navigation'

function Header() {
    const router=useRouter();

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    
      // useAuthGuard();
    
      useEffect(() => {
        const token = localStorage.getItem("access_token");
    
        if (token) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      }, []);
    
      const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("session_id");
    
        setIsAuthenticated(false);
        router.replace("/auth/signin");
      };
  return (
    <div className="w-full bg-amber-100 flex justify-end items-center p-5 gap-5">

          <User size={28} onClick={()=>router.push("/profile")}/>
          {isAuthenticated ? (
            <Button onClick={handleLogout} className="p-5">
              Logout
            </Button>
          ) : (
            <Button onClick={() => router.push("/auth/signin")}>Login</Button>
          )}
          
        </div>
  )
}

export default Header
