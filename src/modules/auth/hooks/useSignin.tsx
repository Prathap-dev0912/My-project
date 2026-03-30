import api from "@/lib/httpClient";
import { useMutation } from "@tanstack/react-query";

export default function useSignin() {
  return useMutation({
    mutationKey: ["signIn"],
    mutationFn: async (credentials: { email: string }) => {
      const response = await api.post("/users/login", credentials);
      return response.data;
    },
    onSuccess: (response) => {
      const { otpToken, expiresAt } = response;

      localStorage.setItem("otp_token", otpToken);
      localStorage.setItem("otp_expiry", expiresAt);
    },
  });
}