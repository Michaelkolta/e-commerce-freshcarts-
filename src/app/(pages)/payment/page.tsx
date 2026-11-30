"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cartContext } from "@/Context/CartContext";
import { cashPaymentAction } from "@/paymentAction/cashPayment";
import { onlinePaymentAction } from "@/paymentAction/onlinePayment";
import { useRouter } from "next/navigation";
import { useContext, useRef } from "react";


const Payment = () => {
  const { cartId, afterPayment } = useContext(cartContext);

  console.log(cartId);
  const router = useRouter();
  const details = useRef("");
  const phone = useRef("");
  const city = useRef("");

  async function cashPayment() {
    const values = {
      shippingAddress: {
        details: details.current.value,
        phone: phone.current.value,
        city: city.current.value,
      },
    };

    try {
      const data = await cashPaymentAction(cartId, values);
      afterPayment();
      router.push("/allorders");
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function onlinePayment() {
    const values = {
      shippingAddress: {
        details: details.current.value,
        phone: phone.current.value,
        city: city.current.value,
      },
    };

    try {
      const data = await onlinePaymentAction(cartId, values);
      if(data.status === "success") {
        window.location.href = data.session.url
        
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <div className="w-full md:w-[70%] mx-auto p-5 bg-slate-100">
        <h1 className="text-3xl mb-3 text-center">Payment</h1>

        <Label htmlFor="details">Details</Label>
        <Input ref={details} type="text" id="details" className="mb-4" />
        <Label htmlFor="phone">Phone</Label>
        <Input ref={phone} type="tel" id="phone" className="mb-4" />
        <Label htmlFor="city">City</Label>
        <Input ref={city} type="text" id="city" className="mb-4" />

        <Button onClick={cashPayment} className="me-3 cursor-pointer ">
          Cash payment
        </Button>

        <Button onClick={onlinePayment} className="cursor-pointer ">
          Online payment
        </Button>
      </div>
    </>
  );
};

export default Payment;
