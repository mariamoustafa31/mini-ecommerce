import {z} from "zod"
export const logInSchema = z.object({
email: z.string().superRefine((val, ctx) => {
    if (!val.includes("@")) {
      ctx.addIssue({
        code: "custom",
        message: "Please include an '@' in the email address",
      });
      return;
    }

    const [beforeAt, afterAt] = val.split("@");

    if (!beforeAt) {
      ctx.addIssue({
        code: "custom",
        message: "Email must have a name before '@'",
      });
    }

    if (!afterAt) {
      ctx.addIssue({
        code: "custom",
        message: "Email is incomplete, nothing after '@'",
      });
    }
  }),

   password: z.string().min(8, "Password must be at least 8 characters"),
})

export type LogInData =z.infer<typeof logInSchema>;