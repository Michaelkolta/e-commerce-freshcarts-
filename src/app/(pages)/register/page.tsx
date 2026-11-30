
"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import registerSchema, { RegisterSchemaType } from "@/schema/registerSchema";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const Register = () => {
  const router = useRouter();

  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema),
  });

  async function signUp(values: RegisterSchemaType) {
    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        values
      );

      toast.success(data.message, {
        position: "top-center",
      });

      router.push("/login");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message, {
          position: "top-center",
        });
      }
    }
  }

       return (
    <div className="w-full my-10 p-5 mx-auto lg:w-[60%]">
      <form onSubmit={form.handleSubmit(signUp)}>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Enter your Name</FieldLabel>
                <Input
                  className="mb-5"
                  {...field}
                  type="text"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your Name here"
                  autoComplete="on"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Enter your email</FieldLabel>
                <Input
                  className="mb-5"
                  {...field}
                  type="email"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your email here"
                  autoComplete="on"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  Enter your password
                </FieldLabel>
                <Input
                  className="mb-5"
                  {...field}
                  type="password"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your password here"
                  autoComplete="on"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  Enter your rePassword
                </FieldLabel>
                <Input
                  className="mb-5"
                  {...field}
                  type="password"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your rePassword here"
                  autoComplete="on"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Enter your phone</FieldLabel>
                <Input
                  className="mb-5"
                  {...field}
                  type="tel"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter your phone here"
                  autoComplete="on"
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

            <Button type="submit" className="w-full cursor-pointer">
          Register
        </Button>
      </form>
    </div>
  );
};


export default Register;
