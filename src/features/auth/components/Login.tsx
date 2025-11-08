"use client";

import { Button, Card, CardContent, Input } from "@/components/ui";
import Link from "next/link";
import { useLogin } from "@/features/auth";
import { Eye, EyeOff } from "lucide-react";

/**
 * Login component provides a user authentication form
 *
 * @component
 * @description
 * A form component that handles user login functionality with email and password.
 * Uses the useLogin hook for form handling and validation.
 *
 * Features:
 * - Email and password input fields with validation
 * - Toggle password visibility
 * - Error message display
 * - Link to registration page
 * - Form submission handling
 *
 * @returns  A card containing the login form
 */
const Login = () => {
  const { register, errors, handleSubmitForm, showPassword, setShowPassword } =
    useLogin();

  return (
    <Card className="w-[32em] p-10">
      <CardContent>
        <div className="text-center py-4 space-y-2">
          <h1 className="text-3xl font-semibold">Login Into Account</h1>
          <p>Login into your Account by filling out the form below</p>
        </div>

        <form onSubmit={handleSubmitForm}>
          <div className="space-y-4">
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
              title="submit"
              className="mt-2 w-full cursor-pointer font-serif"
            >
              Submit
            </Button>
          </div>

          <div className="text-center py-2 flex justify-center items-center gap-1">
            <p>Don't have account?</p>
            <Link
              title="Create Account"
              href="/auth/register"
              className="font-semibold underline text-primary"
            >
              Create Account!
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default Login;
