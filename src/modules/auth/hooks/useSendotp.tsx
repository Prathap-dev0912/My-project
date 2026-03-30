import api from "@/lib/httpClient";
import { useMutation } from "@tanstack/react-query";

export default function useSendOtp() {
  return useMutation({
    mutationKey: ["sendOtp"],
    mutationFn: async (email: string) => {
      const response = await api.post("/users/resend-otp", { email });
      return response.data;
    },
  });
}
