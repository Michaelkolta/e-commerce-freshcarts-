import path from "path";
import * as z from "zod";

const registerSchema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters long")
      .max(25, "Name must be at most 25 characters long"),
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
    rePassword: z.string(),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
  })
  .refine(
    function (data) {
      if (data.password === data.rePassword) {
        return true;
      } else {
        return false;
      }
    },
    { path: ["rePassword"], error: "Passwords do not match" },
  );

export default registerSchema;

export type RegisterSchemaType = z.infer<typeof registerSchema>;
