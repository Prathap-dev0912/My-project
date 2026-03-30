import api from "@/lib/httpClient";
import { useQuery } from "@tanstack/react-query";

export const useGetProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await api.get(`/profile`);
      return response.data;
    },
    enabled: typeof window !== "undefined",
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
  
};