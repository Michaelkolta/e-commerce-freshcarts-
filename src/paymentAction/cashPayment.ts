"use server";

import { getMyToken } from "@/utilities/token";
import axios from "axios";

export async function cashPaymentAction(cartId : string , values : object) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please sign in to get your cart.");
  }

  const { data } = await axios.post(
    `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
    values,
    {
      headers: {
        token: token as string,
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return data;
}
