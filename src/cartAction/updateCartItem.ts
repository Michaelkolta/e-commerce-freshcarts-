"use server";

import { getMyToken } from "@/utilities/token";
import axios from "axios";


export async function updateCartItemAction(id : string , count : number) {
    const token = await getMyToken();

if(!token){
    throw new Error("Please sign in to get your cart.");
}

const values = {
    count: count
}

const {data} = await axios.put(`https://ecommerce.routemisr.com/api/v2/cart/${id}`, values,{
    headers: {
        token : token as string,
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    },
}) 

return data
}
