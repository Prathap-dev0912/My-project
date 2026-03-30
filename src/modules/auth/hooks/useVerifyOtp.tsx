import api from "@/lib/httpClient";
import { useMutation } from "@tanstack/react-query";

export default function useVerifyOtp() {
  return useMutation({
    mutationKey: ["verifyOtp"],
    mutationFn: async ({ otp, token, type } : { otp: string; token: string, type:"login" | "signup";}) => {
      const response = await api.post("/users/verify-otp", {
        otp,
        token,
        type,
      });
      return response.data;
    },
    onSuccess: (response) => {
      const { accessToken, refreshToken, sessionId } = response;

      // store only AFTER login verify
      if (accessToken) {
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("refresh_token", refreshToken);
        localStorage.setItem("session_id", sessionId);
      }

      localStorage.removeItem("otp_token");
      localStorage.removeItem("otp_expiry");
    },
  });
}

