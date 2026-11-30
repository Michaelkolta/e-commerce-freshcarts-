import { addProductToCartAction } from "@/cartAction/addProductCart";
import { clearCartItemAction } from "@/cartAction/clearCartItems";
import { getUserCartAction } from "@/cartAction/getUserCart";
import { deleteCartItemAction } from "@/cartAction/removeCartItem";
import { updateCartItemAction } from "@/cartAction/updateCartItem";
import { Cart, CartProduct } from "@/types/cart.t";
import React, { createContext, useEffect, useState } from "react";

export const cartContext = createContext({});
const CartContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [totalCartPrice, settotalCartPrice] = useState(0);
  const [totalCartItems, settotalCartItems] = useState(0);
  const [isloading, setIsLoading] = useState(true);
  const [cartId , setCartId] = useState("")

  function setCartState(data: Cart) {
    setProducts(data.data.products);
    settotalCartPrice(data.data.totalCartPrice);
    settotalCartItems(data.numOfCartItems);
  }

  async function getUserCart() {
    setIsLoading(true);
    try {
      const data: Cart = await getUserCartAction();
      setCartState(data);
      setCartId(data.cartId)
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

 async function addProductCart(id: string) {
  try {
    const data = await addProductToCartAction(id);

    if (data.success) {
      setCartId(data.cartId);
      await getUserCart();
    }

    return data;
  } catch (error) {
    console.error("Error adding product to cart:", error);
    throw error;
  }
}
  async function deleteCartItem(id: string) {
    try {
      const data = await deleteCartItemAction(id);
      setCartState(data);
      setCartId(data.cartId)
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async function updateCartItem(id: string, count: number) {
    try {
      const data = await updateCartItemAction(id, count);
      setCartState(data);
      setCartId(data.cartId)
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  async function clearCartItem() {
    try {
      const data = await clearCartItemAction();
      setCartState(data);
      setCartId('')
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }


  function afterPayment() {
    setProducts([]);
    settotalCartPrice(0);
    settotalCartItems(0);
    setCartId('')
  }

  useEffect(() => {
    getUserCart();
  }, []);
  return (
    <cartContext.Provider
      value={{
        products,
        totalCartPrice,
        totalCartItems,
        addProductCart,
        isloading,
        deleteCartItem,
        updateCartItem,
        clearCartItem,
        cartId,
        afterPayment,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};

export default CartContextProvider;
