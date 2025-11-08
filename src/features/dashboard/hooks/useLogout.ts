/**
 * @file useLogout.ts
 * @description
 * A custom React hook that handles the user logout process.  
 * It clears all user-related data from `localStorage` and cookies,  
 * displays a toast notification, and redirects the user to the login page.
 *
 * @hook
 * @example
 * ```tsx
 * import { useLogout } from "@/features/auth/hooks/useLogout";
 *
 * export default function LogoutButton() {
 *   const { handleLogout } = useLogout();
 *
 *   return (
 *     <button onClick={handleLogout} className="btn">
 *       Logout
 *     </button>
 *   );
 * }
 * ```
 *
 * @returns {{ handleLogout: () => void }} An object containing the logout handler function.
 *
 * @remarks
 * - Uses Next.js `useRouter` for navigation.
 * - Uses `sonner` library to display a toast message on successful logout.
 * - Clears both `localStorage` and the `userData` cookie to fully sign the user out.
 *
 * @dependencies
 * - `next/navigation` → For client-side redirection.
 * - `sonner` → For showing toast notifications.
 */
"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogout() {
  const router = useRouter();

  /**
   * Clears all stored user data (cookies + localStorage),
   * shows a success message, and redirects to the login page.
   */
  const handleLogout = () => {
    localStorage.clear();
    document.cookie = "userData=; Max-Age=0; path=/;";
    toast("You have been logged out!");
    router.push("/auth/login");
  };

  return { handleLogout };
}
