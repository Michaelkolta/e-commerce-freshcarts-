"use client";

import { SessionProvider } from "next-auth/react";
import CartContextProvider from "./Context/CartContext";

const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <SessionProvider>
      <CartContextProvider>{children}</CartContextProvider>
    </SessionProvider>
  );
};

export default Provider;
