"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogInData, logInSchema } from "@/features/auth";
import { getCookie } from "cookies-next";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";

export const useLogin = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LogInData>({
    resolver: zodResolver(logInSchema),
    mode: "onChange",
  });

  const onSubmit = (data: LogInData) => {
    const savedUser = getCookie("userData");

    // تأكد إن الكوكي موجودة
    if (!savedUser) {
      toast.error("No user data found. Please register first.");
      return;
    }

    let parsedUser;
    try {
      parsedUser = JSON.parse(savedUser as string);
    } catch (error) {
      console.error("Error parsing cookie:", error);
      toast.error("Invalid user data format.");
      return;
    }

    // التحقق من البيانات
    if (
      parsedUser.email === data.email &&
      parsedUser.password === data.password
    ) {
      toast.success("Login Successful!");
      router.push("/dashboard/products-overview");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return {
    showPassword, 
    setShowPassword,
    register,
    errors,
    handleSubmitForm: handleSubmit(onSubmit),
  };
};
