import api from "@/lib/httpClient";
import { useMutation } from "@tanstack/react-query";

export const useCreateProfile = () => {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post("/profile", data);
      return response.data;
    },
  });
};