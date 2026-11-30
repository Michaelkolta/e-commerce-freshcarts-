"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import logo from "../../../../public/images/logo.png";
import { useCartContext } from "@/Context/CartContext";
import { Badge } from "@/components/ui/badge";
type IconName =
  | "gift"
  | "phone"
  | "mail"
  | "user"
  | "user-plus"
  | "chevron-down"
  | "headset"
  | "heart"
  | "cart"
  | "menu"
  | "search"
  | "logout";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "gift":
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="13" rx="2" />
          <path d="M12 8v13M3 12h18M12 8H7a2.5 2.5 0 1 1 2.5-2.5L12 8Zm0 0h5a2.5 2.5 0 1 0-2.5-2.5L12 8Z" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.9L7.1 10.5a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.9-.6l3 .5a2 2 0 0 1 2.1 2.4Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 6L2 7" />
        </svg>
      );

    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      );

    case "user-plus":
      return (
        <svg {...common}>
          <path d="M15 21v-2a6 6 0 0 0-12 0v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M19 8v6m-3-3h6" />
        </svg>
      );

    case "chevron-down":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );

    case "headset":
      return (
        <svg {...common}>
          <path d="M3 14v-3a9 9 0 0 1 18 0v3" />
          <rect x="3" y="13" width="4" height="7" rx="2" />
          <rect x="17" y="13" width="4" height="7" rx="2" />
          <path d="M17 21h-5" />
        </svg>
      );

    case "heart":
      return (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
        </svg>
      );

    case "cart":
      return (
        <svg {...common}>
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
        </svg>
      );

    case "menu":
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );

    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      );

    case "logout":
      return (
        <svg {...common}>
          <path d="M10 17l5-5-5-5" />
          <path d="M15 12H3" />
          <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
        </svg>
      );
  }
}

const categories = [
  ["All Categories", "/categories"],
  ["Electronics", "/categories/electronics"],
  ["Women's Fashion", "/categories/women-fashion"],
  ["Men's Fashion", "/categories/mens-fashion"],
  ["Beauty & Health Care", "/categories/beauty-health-care"],
];

const navLinkClass =
  "rounded-lg py-2 text-[15px] transition-colors hover:bg-green-50 hover:text-green-600 lg:py-1";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { status } = useSession();

  const { totalCartItems } = useCartContext();

  const isAuthenticated = status === "authenticated";
  const isUnauthenticated = status === "unauthenticated";
  const isLoading = status === "loading";

  const closeSidebar = () => setSidebarOpen(false);

  async function handleLogout() {
    closeSidebar();
    await signOut({ callbackUrl: "/login" });
  }

  const SearchForm = (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex min-w-0 flex-1 items-center rounded-full border border-gray-200 bg-[#fafbfc] p-1.5 pl-5"
    >
      <Input
        type="search"
        placeholder="Search products, brands and more..."
        aria-label="Search products"
        className="h-10 min-w-0 flex-1 border-0 bg-transparent text-sm shadow-none focus-visible:ring-0"
      />

      <Button
        type="submit"
        size="icon"
        aria-label="Search"
        className="h-10 w-10 shrink-0 rounded-full bg-green-600 text-white hover:bg-green-700"
      >
        <Icon name="search" size={19} />
      </Button>
    </form>
  );

  const CategoriesDropdown = () => (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={`${navLinkClass} h-auto justify-start px-2 font-normal`}
          />
        }
      >
        Categories
        <span className="ml-1">
          <Icon name="chevron-down" size={16} />
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-56 rounded-xl border-gray-100 bg-white p-2 shadow-lg"
      >
        {categories.map(([label, href]) => (
          <DropdownMenuItem
            key={href}
            render={
              <Link
                href={href}
                onClick={closeSidebar}
                className="cursor-pointer rounded-lg focus:bg-green-50 focus:text-green-600"
              />
            }
          >
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const NavigationLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <Link href="/" onClick={closeSidebar} className={navLinkClass}>
        Home
      </Link>

      <Link href="/shop" onClick={closeSidebar} className={navLinkClass}>
        Shop
      </Link>

      <div className={mobile ? "w-full" : "shrink-0"}>
        <CategoriesDropdown />
      </div>

      <Link href="/brands" onClick={closeSidebar} className={navLinkClass}>
        Brands
      </Link>

      <Link href="/allorders" onClick={closeSidebar} className={navLinkClass}>
        All Orders
      </Link>
    </>
  );

  const WishlistCart = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <Link
        href="/wishlist"
        onClick={mobile ? closeSidebar : undefined}
        aria-label="Wishlist"
        className={
          mobile
            ? "flex items-center gap-3 py-1 transition hover:text-green-600"
            : "flex shrink-0 items-center text-slate-500 transition hover:text-green-600"
        }
      >
        <Icon name="heart" size={20} />
        {mobile && <span>Wishlist</span>}
      </Link>

      <Link
        href="/cart"
        onClick={mobile ? closeSidebar : undefined}
        aria-label={`Shopping cart, ${totalCartItems} items`}
        className={
          mobile
            ? "flex items-center gap-3 py-1 transition hover:text-green-600"
            : "flex shrink-0 items-center text-slate-500 transition hover:text-green-600"
        }
      >
        <span className="relative">
          <Icon name="cart" size={22} />

          <Badge
            variant="default"
            className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] text-white"
          >
            {totalCartItems}
          </Badge>
        </span>

        {mobile && <span>Shopping Cart ({totalCartItems})</span>}
      </Link>
    </>
  );

  const AuthActions = ({ mobile = false }: { mobile?: boolean }) => {
    if (isLoading) {
      return (
        <p className="text-sm text-gray-400" aria-live="polite">
          Loading account...
        </p>
      );
    }

    if (isAuthenticated) {
      return (
        <Button
          type="button"
          onClick={handleLogout}
          className={
            mobile
              ? "w-full justify-start gap-3 bg-red-600 text-white hover:bg-red-700"
              : "rounded-full bg-red-600 text-white hover:bg-red-700 cursor-pointer"
          }
        >
          <Icon name="logout" size={18} />
          Logout
        </Button>
      );
    }

    return (
      <>
        <Link
          href="/login"
          onClick={mobile ? closeSidebar : undefined}
          className={
            mobile
              ? "flex items-center gap-3 py-1 transition hover:text-green-600"
              : "flex items-center gap-2 transition hover:text-green-600"
          }
        >
          <Icon name="user" size={18} />
          Sign In
        </Link>

        <Link
          href="/register"
          onClick={mobile ? closeSidebar : undefined}
          className={
            mobile
              ? "flex items-center gap-3 py-1 transition hover:text-green-600"
              : "flex items-center gap-2 transition hover:text-green-600"
          }
        >
          <Icon name="user-plus" size={18} />
          Register
        </Link>
      </>
    );
  };

  return (
    <>
      {/* Top bar: large screens */}
      <div className="hidden items-center justify-between border-b border-gray-200 bg-gray-50 px-6 py-3 text-sm text-gray-600 lg:flex">
        <div className="flex items-center gap-2">
          <span className="text-green-600">
            <Icon name="gift" size={17} />
          </span>
          <span>New Arrivals Daily</span>
        </div>

        <div className="flex items-center gap-5">
          <a href="tel:+18001234567" className="flex items-center gap-2">
            <Icon name="phone" size={16} />
            <span>+1 (800) 123-4567</span>
          </a>

          <a
            href="mailto:support@freshcart.com"
            className="flex items-center gap-2"
          >
            <Icon name="mail" size={16} />
            <span>support@freshcart.com</span>
          </a>

          <Separator orientation="vertical" className="h-6" />

          <AuthActions />
        </div>
      </div>

      <header className="relative w-full bg-white text-[#334155]">
        <nav className="flex min-h-[76px] items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 lg:min-h-[86px] lg:gap-4 xl:gap-5">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src={logo}
              alt="FreshCart"
              priority
              className="h-6 w-auto object-contain sm:h-7"
            />
          </Link>

          {/* Search: md and above */}
          <div className="hidden min-w-[100px] flex-1 md:flex">
            {SearchForm}
          </div>

          {/* Navigation links: authenticated only */}
          {isAuthenticated && (
            <div className="hidden shrink-0 items-center gap-3 lg:flex xl:gap-5">
              <NavigationLinks />
            </div>
          )}

          {/* Support: xl and above */}
          <Link
            href="/support"
            className="hidden shrink-0 items-center gap-2 border-r border-gray-200 pr-4 xl:flex"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
              <Icon name="headset" size={21} />
            </span>

            <span className="whitespace-nowrap text-sm leading-5">
              <span className="block text-gray-400">Support</span>
              <span className="font-medium text-slate-700">24/7 Help</span>
            </span>
          </Link>

          {/* Wishlist and cart: authenticated desktop only */}
          {isAuthenticated && (
            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <WishlistCart />
            </div>
          )}

          {/* Authentication actions: desktop */}
          <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex">
            <AuthActions />
          </div>

          {/* Wishlist, cart and menu: small/medium screens */}
          <div className="ml-auto flex shrink-0 items-center gap-3 lg:hidden">
            {isAuthenticated && (
              <div className="hidden items-center gap-3 sm:flex">
                <WishlistCart />
              </div>
            )}

            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <Button
                type="button"
                size="icon"
                aria-label="Open navigation menu"
                className="h-10 w-10 rounded-full bg-green-600 text-white transition hover:bg-white hover:text-green-600"
                onClick={() => setSidebarOpen(true)}
              >
                <Icon name="menu" size={23} />
              </Button>

              <SheetContent
                side="right"
                className="flex h-dvh w-[min(320px,85vw)] flex-col overflow-y-auto bg-white p-0 text-[#334155]"
              >
                <SheetHeader className="flex flex-row items-center justify-between border-b border-gray-200 px-5 py-5 text-left">
                  <Link href="/" onClick={closeSidebar}>
                    <Image
                      src={logo}
                      alt="FreshCart"
                      className="h-7 w-auto object-contain"
                    />
                  </Link>

                  <SheetTitle className="sr-only">
                    FreshCart navigation
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-1 flex-col gap-6 px-5 py-6">
                  {/* Navigation links: authenticated only */}
                  {isAuthenticated && (
                    <>
                      <section>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                          Navigation
                        </p>

                        <div className="flex flex-col gap-3">
                          <NavigationLinks mobile />
                        </div>
                      </section>

                      <Separator />
                    </>
                  )}

                  {/* Account */}
                  <section>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Your Account
                    </p>

                    <div className="flex flex-col gap-4">
                      {isAuthenticated && <WishlistCart mobile />}

                      <AuthActions mobile />
                    </div>
                  </section>

                  {/* Support */}
                  <Link
                    href="/support"
                    onClick={closeSidebar}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4 transition hover:border-green-200 hover:bg-green-50 hover:text-green-600"
                  >
                    <Icon name="headset" size={23} />

                    <span className="flex flex-col text-sm">
                      <span className="font-semibold">Support</span>
                      <span className="text-gray-400">24/7 Help</span>
                    </span>
                  </Link>

                  {/* Contact information */}
                  <div className="border-t border-gray-200 pt-5 text-sm text-gray-500">
                    <a
                      href="tel:+18001234567"
                      className="mb-3 flex items-center gap-3 hover:text-green-600"
                    >
                      <Icon name="phone" size={17} />
                      +1 (800) 123-4567
                    </a>

                    <a
                      href="mailto:support@freshcart.com"
                      className="flex items-center gap-3 break-all hover:text-green-600"
                    >
                      <Icon name="mail" size={17} />
                      support@freshcart.com
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>

        {/* Search: below md */}
        <div className="px-3 pb-4 sm:px-5 md:hidden">{SearchForm}</div>
      </header>
    </>
  );
}
