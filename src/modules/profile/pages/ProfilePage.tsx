"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { useGetProfile } from "../hooks/GetProfile";
import useUpdateUser from "../hooks/useUpdateProfile";

import { toast } from "sonner";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";

const profileFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phoneNumber: z
    .string()
    .regex(/^[0-9]+$/, "Only digits allowed")
    .min(9, "Minimum 9 digits"),
  email: z.string().email("Invalid email"),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function ProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const [editMode, setEditMode] = useState(false);
  const queryClient = useQueryClient();

  const { data } = useGetProfile();
  const { mutate: updateUser, isPending } = useUpdateUser();

  console.log("Profile Data:", data);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phoneNumber: "",
      email: "",
    },
    mode: "onChange",
  });

  // ✅ Populate form when data comes
  useEffect(() => {
    if (data) {
      form.reset({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        phoneNumber: data.phoneNumber || "",
        email: data.email || "",
      });
    }
  }, [data, form]);

  const onSubmit = (values: ProfileFormValues) => {
    updateUser(values, {
      onSuccess: () => {
        toast.success("Profile updated successfully");
        // queryClient.invalidateQueries({ queryKey: ["profile", id] });
        setEditMode(false);
      },
      onError: (err: any) => {
        toast.error(err?.message || "Update failed");
      },
    });
  };

  // if (isLoading) {
  //   return <div className="p-6 text-center">Loading profile...</div>;
  // }

  // if (isError) {
  //   return (
  //     <div className="p-6 text-center text-red-500">
  //       {(error as any)?.message || "Something went wrong"}{" "}
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center gap-6 p-6">
      {/* Profile Card */}
      <div className="flex flex-col items-center bg-white shadow-md rounded-xl p-6 w-[250px] gap-4">
        <div className="relative w-28 h-28">
          <Image
            src="/strangerTOP.jpg"
            alt="profile"
            fill
            className="rounded-full object-cover border-4 border-orange-500"
          />
        </div>

        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-800">
            {data?.firstName || "No Name"}
          </h2>
          <p className="text-gray-500 text-sm">{data?.email || "-"}</p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-xl">
        {/* Edit Button */}
        <div className="flex justify-end mb-4">
          {!editMode ? (
            <Button onClick={() => setEditMode(true)}>Edit</Button>
          ) : (
            <Button variant="ghost" onClick={() => setEditMode(false)}>
              Cancel
            </Button>
          )}
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {/* First Name */}
          <div>
            <label className="text-sm text-gray-600">First Name</label>
            <input
              {...form.register("firstName")}
              disabled={!editMode}
              className="w-full mt-1 p-3 border rounded-lg"
            />
            {form.formState.errors.firstName && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.firstName.message}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="text-sm text-gray-600">Last Name</label>
            <input
              {...form.register("lastName")}
              disabled={!editMode}
              className="w-full mt-1 p-3 border rounded-lg"
            />
            {form.formState.errors.lastName && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.lastName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              {...form.register("email")}
              disabled={!editMode}
              className="w-full mt-1 p-3 border rounded-lg"
            />
            {form.formState.errors.email && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-600">Phone Number</label>
            <input
              {...form.register("phoneNumber")}
              disabled={!editMode}
              className="w-full mt-1 p-3 border rounded-lg"
            />
            {form.formState.errors.phoneNumber && (
              <p className="text-red-500 text-sm">
                {form.formState.errors.phoneNumber.message}
              </p>
            )}
          </div>

          {/* Save Button */}
          {editMode && (
            <div className="col-span-2 flex justify-end">
              <Button
                type="submit"
                disabled={
                  !form.formState.isDirty ||
                  !form.formState.isValid ||
                  isPending
                }
              >
                {isPending ? "Saving..." : "Save"}
              </Button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
