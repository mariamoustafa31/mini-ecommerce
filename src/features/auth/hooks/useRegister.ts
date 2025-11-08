"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterData, registerSchema } from "@/features/auth";
import { setCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Custom hook for handling user registration logic.
 *
 * - Uses react-hook-form with Zod validation.
 * - On submit, stores user credentials in cookies.
 * - Redirects user to login page after registration.
 *
 * @returns {object} register, errors, handleSubmitForm
 *
 * @example
 * const { register, errors, handleSubmitForm } = useRegister();
 * <form onSubmit={handleSubmitForm}>...</form>
 */
export const useRegister = () => {
  const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const onSubmit = (data: RegisterData) => {
    setCookie(
      "userData",
      JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
      {
        maxAge: 60 * 60 * 24 * 7, 
        path: "/",
      }
    );

    console.log("Cookie Saved ", data);
    router.push("/auth/login");
  };

  return {showPassword, setShowPassword, register, errors, handleSubmitForm: handleSubmit(onSubmit) };
};
