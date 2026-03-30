import {useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/httpClient";
import { toast } from "sonner";

export default function useUpdateUser() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (data: any) => {
            const response = await api.put("/profile", data);
            return response.data;
        },
        onSuccess: (data: any) => {
            queryClient.setQueryData(["profile"], data.user);
            toast.success("Profile updated successfully");
        },
        onError: (error: any) => {
            toast.error(error.response.data.message);
        },
    });
}