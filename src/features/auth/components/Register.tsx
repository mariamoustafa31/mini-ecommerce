"use client";

import { Button, Card, CardContent, Input } from "@/components/ui";
import Link from "next/link";
import { useRegister } from "@/features/auth";
import { Eye, EyeOff } from "lucide-react";

/**
 * @component Register
 * @description
 * The `Register` component renders a registration form that allows users to create a new account.
 * It includes fields for name, email, and password, with validation errors displayed under each input.
 *
 * The component uses a custom hook `useRegister()` to handle:
 * - Form registration and validation (`register`, `errors`)
 * - Submission handling (`handleSubmitForm`)
 * - Password visibility toggle (`showPassword`, `setShowPassword`)
 *
 * @example
 * ```tsx
 * import Register from "@/features/auth/components/Register";
 *
 * export default function RegisterPage() {
 *   return <Register />;
 * }
 * ```
 *
 * @returns A styled card containing a registration form with validation and password visibility toggle.
 */

const Register = () => {
  const { register, errors, handleSubmitForm, showPassword, setShowPassword } =
    useRegister();

  return (
    <Card className=" w-[32em]  p-10">
      <CardContent>
        <form onSubmit={handleSubmitForm}>
          <div className="text-center py-4 space-y-2">
            <h1 className="text-3xl font-semibold">Create Account</h1>
            <p>Create New Account by filling out the form below</p>
          </div>

          <div className="space-y-4">
            <Input
              type="text"
              placeholder="First Name"
              {...register("name")}
              className="bg-background"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}

            <Input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="bg-background"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password")}
                className="bg-background pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowPassword(!showPassword)}
                size="icon"
                className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 bg-transparent hover:bg-transparent hover:text-primary"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}

            <Button
              title="Submit"
              className="mt-2 w-full cursor-pointer font-serif"
            >
              Submit
            </Button>
          </div>

          <div className="text-center py-2 flex justify-center items-center gap-1">
            <p>Already have account?</p>
            <Link
              title="Login"
              href="/auth/login"
              className="font-semibold underline text-primary"
            >
              Login!
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default Register;
