import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your e-mail",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your Password",
        },
      },
      authorize: async function (credentials) {
        const res = await fetch(`${process.env.API}/auth/signin`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
        });
        const user = await res.json();
        console.log(user);

        if (user.message === "success") {
          const { id }: { id: string } = jwtDecode(user.token);
          return {
            id: id,
            user: user.user,
            token: user.token,
          };
        }
        throw new Error(user.message);
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if(user){
        token.token = user?.token
        token.user = user?.user
      }

      
      return token;
    },
    async session({ session,  token }) {
      if(token){
        session.user = token.user
      }
      return session
    },
  },
};
