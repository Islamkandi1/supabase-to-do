import * as z from "zod";

const signInSchema = z
  .object({
    email: z.string().email({ message: "invalid E-mail" }),
    password: z
      .string()
      .min(6, { message: "password must be at least 6 letter" })
      .regex(/^[A-Z]{1}[a-z0-9]{6,}$/, {
        message: "password must start with uppercase",
      }),
  });
export default signInSchema;
