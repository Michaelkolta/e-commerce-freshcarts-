"use server";

import { getMyToken } from "@/utilities/token";
import axios from "axios";


export async function deleteCartItemAction(id : string) {
    const token = await getMyToken();

if(!token){
    throw new Error("Please sign in to get your cart.");
}

const {data} = await axios.delete(`https://ecommerce.routemisr.com/api/v2/cart/${id}`,{
    headers: {
        token : token as string,
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    },
}) 

return data
}
