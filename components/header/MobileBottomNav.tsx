"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useCart } from "@/components/cart/CartContext";
import {
  AccountIcon,
  BagIcon,
  CategoriesIcon,
  HomeIcon,
  ShopIcon,
} from "@/components/ui/NavIcons";

// Aurora is the soft, airy theme, so its bar floats: a frosted pill inset from
// the screen edges. The active tab gets a filled disc behind its icon and its
// label slides open beside it; the other four stay icon-only.

const TABS = [
  { key: "home", href: "/", label: "Home", Icon: HomeIcon },
  { key: "shop", href: "/shop", label: "Shop", Icon: ShopIcon },
  { key: "categories", href: "/categories", label: "Categories", Icon: CategoriesIcon },
  { key: "bag", href: null, label: "Bag", Icon: BagIcon },
  { key: "account", href: "/login", label: "Account", Icon: AccountIcon },
] as const;

function isActive(pathname: string, href: string | null) {
  if (!href) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileBottomNav() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  // Checkout is a focused flow with its own sticky pay button.
  const hidden = pathname === "/checkout" || pathname.startsWith("/checkout/");

  // Tell anything else pinned to the bottom (the chat bubble) how tall we are.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--sf-bottom-nav", hidden ? "0px" : "84px");
    return () => {
      root.style.removeProperty("--sf-bottom-nav");
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <>
      {/* Keeps the footer from sitting under the floating bar. */}
      <div aria-hidden className="h-[84px] lg:hidden" />
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div className="mx-auto flex max-w-md items-center justify-between rounded-full border border-black/10 bg-[var(--background)]/90 p-1.5 shadow-[0_14px_34px_-6px_rgba(0,0,0,0.38),0_3px_8px_rgba(0,0,0,0.14)] ring-1 ring-white/60 backdrop-blur-xl">
          {TABS.map(({ key, href, label, Icon }) => {
            const active = isActive(pathname, href);
            const inner = (
              <>
                {active ? (
                  <motion.span
                    layoutId="aurora-nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--foreground)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span
                  className={`relative z-10 flex items-center gap-2 ${
                    active ? "text-[var(--background)]" : "text-[var(--foreground)]"
                  }`}
                >
                  <span className="relative">
                    <Icon className="size-[22px]" />
                    {key === "bag" && itemCount > 0 ? (
                      <span className="absolute -right-2 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold leading-none text-white">
                        {itemCount}
                      </span>
                    ) : null}
                  </span>
                  {active ? (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      className="overflow-hidden whitespace-nowrap pr-1 text-[12px] font-medium"
                    >
                      {label}
                    </motion.span>
                  ) : null}
                </span>
              </>
            );
            const cls = "relative flex h-11 items-center justify-center rounded-full px-3.5";
            return href ? (
              <Link key={key} href={href} aria-label={label} aria-current={active ? "page" : undefined} className={cls}>
                {inner}
              </Link>
            ) : (
              <button key={key} type="button" aria-label={label} onClick={openDrawer} className={cls}>
                {inner}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
