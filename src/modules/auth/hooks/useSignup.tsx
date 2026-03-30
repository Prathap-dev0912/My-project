import api from "@/lib/httpClient";
import { useMutation } from "@tanstack/react-query";

export default function useSignUp() {
  return useMutation({
    mutationKey: ["signUp"],
    mutationFn: async (data) => {
      const response = await api.post("/users/signup", data);
      return response.data;
    },
    onSuccess: (response) => {
      const { otpToken, expiresAt } = response;

      localStorage.setItem("otp_token", otpToken);
      localStorage.setItem("otp_expiry", expiresAt);
    },
  });
}
