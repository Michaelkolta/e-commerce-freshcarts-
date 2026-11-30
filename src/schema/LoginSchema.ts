import path from "path";
import * as z from "zod";

const loginSchema = z.object({
  email: z
    .string()
    .email("Invalid email address")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Password not match",
    ),
});

export default loginSchema;

export type LoginSchemaType = z.infer<typeof loginSchema>;
