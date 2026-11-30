"use client";

import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { toast } from "sonner";
import { cartContext } from "@/Context/CartContext";

const CardBtn = ({ id }: { id: string }) => {
  const { addProductCart } = useContext(cartContext);

  async function addProductToCart() {
    try {
      const data = await addProductCart(id);
      if (data?.success) {
        toast.success(data.message, {
          position: "top-center",
        });
      } else {
        toast.error(data?.message ?? "Product add failed to your cart", {
          position: "top-center",
        });
      }
    } catch {
      toast.error("Product add failed to your cart", {
        position: "top-center",
      });
    }
  }

  return (
    <>
      <Button
        onClick={addProductToCart}
        className="w-full cursor-pointer text-white bg-green-500 hover:bg-green-700 "
        size="lg"
      >
        Add to cart
      </Button>
    </>
  );
};

export default CardBtn;
