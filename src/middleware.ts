import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });

  const { pathname } = request.nextUrl;

  const authPages = ["/login", "/register"];
  const routes = [
    "/",
    "/home",
    "/shop",
    "/brands",
    "/cart",
    "/checkout",
    "/wishlist",
    "/productDetails",
    "/categories",
    "/payment",
    "/allorders",
    "/allOrders",
  ];

  if (!token && routes.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (token && authPages.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}
// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/",
    "/home",
    "/shop",
    "/brands",
    "/cart",
    "/checkout",
    "/wishlist",
    "/productDetails",
    "/categories",
    "/login",
    "/register",
    "/payment",
    "/allorders",
     "/allOrders",
  ],
};
