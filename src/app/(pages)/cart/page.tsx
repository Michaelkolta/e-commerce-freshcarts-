"use client";

import Loading from "@/app/loading";
import { Button } from "@/components/ui/button";
import { cartContext } from "@/Context/CartContext";
import { CartProduct } from "@/types/cart.t";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";

const Cart = () => {
  const {
    products,
    totalCartPrice,
    isloading,
    deleteCartItem,
    updateCartItem,
    clearCartItem,
  } = useContext(cartContext);

  if (isloading) {
    return <Loading />;
  }

  return (
    <div className="my-12 mx-3">
      {products.length === 0 ? (
        <h1 className="text-2xl font-bold text-green-500 pb-4">
          No Product Found
        </h1>
      ) : (
        <div className="w-full md:w-[90%] mx-auto p-5 bg-slate-100">
          <h1 className="text-2xl font-bold text-green-500 pb-4">Cart</h1>

          <p className="font-mono my-3 text-green-700">
            Total cart Price: {totalCartPrice} EGP
          </p>

          <Button onClick={clearCartItem} className="mb-5">
            Clear Cart
          </Button>
          
            <Button  className="mb-5 ms-3">
              <Link href="/payment">payment</Link>
            </Button>
         

          {products.map((product: CartProduct, idx: number) => {
            return (
              <div
                key={idx}
                className="flex justify-between items-center py-3 border-b border-green-700/20"
              >
                {/* Product details go here */}
                <div className="flex  gap-3">
                  <Image
                    src={product.product.imageCover}
                    alt=""
                    height={200}
                    width={200}
                  ></Image>
                  <div>
                    <h2 className="text-xl ">{product.product.title}</h2>
                    <p className="my-3">Price : {product.price}</p>
                    <Button onClick={() => deleteCartItem(product.product.id)}>
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="flex gap-3 items-center">
                  <Button
                    onClick={() =>
                      updateCartItem(product.product.id, product.count + 1)
                    }
                  >
                    +
                  </Button>
                  <span>{product.count}</span>
                  <Button
                    onClick={() =>
                      updateCartItem(product.product.id, product.count - 1)
                    }
                  >
                    -
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default Cart;
