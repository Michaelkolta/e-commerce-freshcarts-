"use client";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React from "react";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import loginSchema, { LoginSchemaType } from "@/schema/LoginSchema";
import { signIn } from "next-auth/react";
const Login = () => {
  const router = useRouter();

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function signin(values: LoginSchemaType) {
    // try {
    //   const { data } = await axios.post(
    //     "https://ecommerce.routemisr.com/api/v1/auth/signin",
    //     values,
    //   );

    //   console.log(data);
    //   toast.success(data.message, {
    //     position: "top-center",
    //   });
    //   router.push("/");
    // } catch (error) {
    //   toast.error(error?.response?.error?.message);
    // }

    const res = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    });

    console.log(res);

    if (res?.ok === true) {
      toast.success("Login Successfully ", {
        position: "top-center",
      });

      window.location.href = res.url || "/";
    } else {
      toast.error("Incorrect E-mail or password ", {
        position: "top-center",
      });
    }
  }

  return (
    <div className="w-full my-10 p-5 mx-auto lg:w:[60%] ">
      <form onSubmit={form.handleSubmit(signin)}>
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

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Enter your password</FieldLabel>
              <Input
                className="mb-5"
                {...field}
                type="password"
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your password here"
                autoComplete="on"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" className="w-full cursor-pointer">
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
