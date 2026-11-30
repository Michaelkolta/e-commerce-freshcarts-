
"use server";

import { getMyToken } from "@/utilities/token";
import axios from "axios";
import { jwtDecode } from 'jwt-decode';

export async function getUserOrderAction() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please sign in to get your cart.");
  }

  const { id } : { id : string } = jwtDecode(token) ;


  const { data } = await axios.get(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,
  );

  return data;
}