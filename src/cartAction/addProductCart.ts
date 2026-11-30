
"use server";

import { getMyToken } from "@/utilities/token";
import axios from "axios";

export async function addProductToCartAction(id: string) {
  const token = await getMyToken();

  if (!token) {
    return {
      success: false,
      message: "Please sign in to add products to your cart.",
    };
  }

  if (!id.trim()) {
    return { success: false, message: "A product ID is required." };
  }

  try {
    const { data } = await axios.post(
      "https://ecommerce.routemisr.com/api/v2/cart",
      { productId: id },
      {
        headers: {
          token,
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return {
      success: true,
      message: data.message ?? "Product added to cart.",
    };
  } catch (error) {
    if (axios.isAxiosError<{ message?: string }>(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ??
          "Unable to add this product to your cart.",
      };
    }

    throw error;
  }
}
