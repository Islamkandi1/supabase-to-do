import * as z from "zod";

const signupSchema = z
  .object({
    name: z
      .string()
      .min(3, { message: "name must at least three letters" })
      .max(10, { message: "name is to long" })
      .transform((s) => s.trim()),
    email: z.string().email({ message: "invalid E-mail" }),
    password: z
      .string()
      .min(6, { message: "password must be at least 6 letter" })
      .regex(/^[A-Z]{1}[a-z0-9]{6,}$/, {
        message: "password must start with uppercase",
      }),
    confirmPassword: z
      .string()
      .min(6, { message: "confirm password must be at least 6 letter" })
      .regex(/^[A-Z]{1}[a-z0-9]{6,}$/, {
        message: "confirm password must start with uppercase",
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export default signupSchema;
