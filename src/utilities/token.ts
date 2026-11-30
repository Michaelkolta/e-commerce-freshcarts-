
"use server";
import { getToken } from "next-auth/jwt";
import { headers } from "next/headers";
import { NextRequest } from "next/server";

export async function getMyToken() {
  const request = new NextRequest("http://localhost", {
    headers: await headers(),
  });
  const session = await getToken({ req: request });

  return typeof session?.token === "string" ? session.token : null;
}
