"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { UserDropdown } from "./UserDropdown";
import { GlobalSearch } from "./GlobalSearch";
import { CartButton } from "./CartButton";
import { WishlistButton } from "./WishlistButton";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { useState, useRef, useEffect } from "react";
import { LOGO_PATH, LOGO_ALT } from "@/constants/config";
import { NAV_MENU_ITEMS } from "@/constants/nav-menu";

const DETAILS_PATTERN = /^\/products\/[^/]+$/;
const SEARCH_DEBOUNCE_MS = 400;

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDetailsPage = DETAILS_PATTERN.test(pathname ?? "");
  const isProductsPage = pathname === "/products";
  const isCompactNav = isDetailsPage || isProductsPage;
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [detailsSearchQuery, setDetailsSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urlQuery = isProductsPage ? (searchParams.get("q") ?? "") : "";
  useEffect(() => {
    if (isProductsPage) {
      setDetailsSearchQuery(urlQuery);
      setSearchLoading(false);
    }
  }, [isProductsPage, urlQuery]);
  const searchInputValue = detailsSearchQuery;
  const hoverTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInDropdownArea = useRef(false);

  const clearHoverTimeout = () => {
    if (hoverTimeout.current) {
      clearTimeout(hoverTimeout.current);
      hoverTimeout.current = null;
    }
  };

  const handleNavEnter = (label: string) => {
    clearHoverTimeout();
    isInDropdownArea.current = false;
    // Immediately switch to the new dropdown
    setOpenDropdown(label);
  };

  const handleNavLeave = (e?: React.MouseEvent) => {
    if (e && e.relatedTarget && e.relatedTarget instanceof HTMLElement) {
      // Check if mouse is moving to dropdown area
      if (e.relatedTarget.closest('[data-dropdown-area]')) {
        isInDropdownArea.current = true;
        return;
      }
    }
    // Only close if not in dropdown area
    if (!isInDropdownArea.current) {
      hoverTimeout.current = setTimeout(() => {
        if (!isInDropdownArea.current) {
          setOpenDropdown(null);
        }
      }, 200);
    }
  };

  const handleDropdownEnter = (label: string) => {
    clearHoverTimeout();
    isInDropdownArea.current = true;
    setOpenDropdown(label);
  };

  const handleDropdownLeave = (e: React.MouseEvent) => {
    // Check if mouse is moving back to nav item
    if (e.relatedTarget && e.relatedTarget instanceof HTMLElement) {
      if (e.relatedTarget.closest('nav')) {
        isInDropdownArea.current = false;
        return;
      }
    }
    isInDropdownArea.current = false;
    hoverTimeout.current = setTimeout(() => {
      if (!isInDropdownArea.current) {
        setOpenDropdown(null);
      }
    }, 200);
  };

  const applySearch = (q: string) => {
    setSearchLoading(true);
    if (q.trim()) router.push(`/products?q=${encodeURIComponent(q.trim())}`, { scroll: false });
    else router.push("/products", { scroll: false });
  };

  const handleDetailsSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = null;
    }
    applySearch(searchInputValue);
  };

  const handleSearchInputChange = (value: string) => {
    setDetailsSearchQuery(value);
    if (!isProductsPage) return;
    setSearchLoading(true);
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      searchDebounceRef.current = null;
      applySearch(value);
    }, SEARCH_DEBOUNCE_MS);
  };

  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        {isCompactNav ? (
          <>
          <div className="flex h-14 items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => router.push(isDetailsPage ? "/products" : "/")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
              aria-label={isDetailsPage ? "Back to products" : "Go back to home"}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <form
              onSubmit={handleDetailsSearchSubmit}
              className="flex min-w-0 flex-1 items-center rounded-md border border-input bg-muted/30 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
            >
              <input
                type="search"
                value={searchInputValue}
                onChange={(e) => handleSearchInputChange(e.target.value)}
                placeholder="Search products..."
                className="h-9 w-full flex-1 rounded-md border-0 bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-0"
                autoComplete="off"
              />
              {searchLoading && (
                <span className="shrink-0 flex items-center gap-1 px-2 text-xs text-muted-foreground animate-pulse" aria-hidden>
                  <span className="inline-block h-3 w-3 rounded-full border-2 border-muted-foreground/40 border-t-muted-foreground animate-spin" />
                  <span className="hidden sm:inline">Searching…</span>
                </span>
              )}
              <button
                type="submit"
                className="shrink-0 rounded-r-md p-2 text-muted-foreground hover:text-foreground"
                aria-label="Search"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
            <CartButton onOpenCart={() => setCartOpen(true)} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-md p-2 hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          {mobileMenuOpen && (
            <div className="md:hidden border-t py-3 space-y-0.5 animate-in slide-in-from-top">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:bg-muted rounded-md">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                Home
              </Link>
              {session && (
                <Link href="/orders" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:bg-muted rounded-md">
                  Orders
                </Link>
              )}
              <button type="button" onClick={() => { setCartOpen(true); setMobileMenuOpen(false); }} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:bg-muted rounded-md text-left">Cart</button>
              {session ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium hover:bg-muted rounded-md text-left text-destructive"
                >
                  Logout
                </button>
              ) : (
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-md">
                  Sign In
                </Link>
              )}
            </div>
          )}
          </>
        ) : (
        <>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="NYFIO Home">
            <Image
              src={LOGO_PATH}
              alt={LOGO_ALT}
              width={220}
              height={76}
              className="h-12 w-auto object-contain sm:h-14"
              priority
              unoptimized
            />
          </Link>

          <nav
            className="hidden md:flex items-center gap-1"
            onMouseLeave={(e) => {
              handleNavLeave(e);
              clearHoverTimeout();
            }}
          >
            {NAV_MENU_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => {
                  clearHoverTimeout();
                  handleNavEnter(item.label);
                }}
                onMouseLeave={(e) => handleNavLeave(e)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
                >
                  {item.label}
                  <svg
                    className="w-4 h-4 opacity-70"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Link>

                {openDropdown === item.label && (
                  <div
                    data-dropdown-area
                    className="fixed left-1/2 -translate-x-1/2 top-16 w-[70vw] max-w-4xl z-50 pt-2"
                    onMouseEnter={() => handleDropdownEnter(item.label)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    {/* Small bridge area to catch mouse when moving from nav to dropdown */}
                    <div className="h-2 -mt-2" />
                    <div className="rounded-xl border border-border bg-card shadow-xl overflow-hidden flex min-h-[280px]">
                      <div className="flex-1 min-w-0 p-6 flex flex-col">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                          Categories
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 flex-1">
                          {item.categories.map((cat) => (
                            <div key={cat.name}>
                              <Link
                                href={cat.href}
                                className="font-semibold text-foreground hover:text-primary transition-colors block mb-1.5"
                              >
                                {cat.name}
                              </Link>
                              {cat.subCategories && cat.subCategories.length > 0 && (
                                <ul className="space-y-1">
                                  {cat.subCategories.map((sub) => (
                                    <li key={sub.name}>
                                      <Link
                                        href={sub.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors block py-0.5"
                                      >
                                        {sub.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="w-[38%] min-w-[200px] relative bg-muted shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 896px) 200px, 38vw"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {session && (
              <Link
                href="/orders"
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors rounded-md hover:bg-muted/50"
              >
                Orders
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <GlobalSearch />
            <WishlistButton />
            <CartButton onOpenCart={() => setCartOpen(true)} />
            {status === "loading" ? (
              <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
            ) : session ? (
              <UserDropdown />
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="hidden sm:inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/login"
                  className="sm:hidden rounded-md p-2 hover:bg-muted transition-colors"
                  aria-label="Sign in"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden rounded-md p-2 hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-1 animate-in slide-in-from-top">
            {NAV_MENU_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-border/50 last:border-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                >
                  {item.label}
                </Link>
                <ul className="pl-6 pb-2 space-y-1">
                  {item.categories.map((cat) => (
                    <li key={cat.name}>
                      <Link
                        href={cat.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-foreground"
                      >
                        {cat.name}
                      </Link>
                      {cat.subCategories?.map((sub) => (
                        <li key={sub.name} className="pl-3">
                          <Link
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-1 text-xs text-muted-foreground hover:text-foreground"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {session && (
              <>
                <Link
                  href="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                >
                  Orders
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full text-left block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors text-destructive"
                >
                  Logout
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => { setCartOpen(true); setMobileMenuOpen(false); }}
              className="w-full text-left block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
            >
              Cart
            </button>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
            >
              Wishlist
            </Link>
            {!session && (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-md text-center hover:bg-primary/90 transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        )}
        </>
        )}
      </div>
    </header>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
