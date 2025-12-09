"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import CartModal from "./CartModal";
import NavLink from "./NavLink";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [currentOwnerId, setCurrentOwnerId] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [totalQty, setTotalQty] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("guestId") && status === "unauthenticated") {
      localStorage.setItem("guestId", crypto.randomUUID());
    }

    const fetchCart = async () => {
      const ownerId = session?.user?.id || localStorage.getItem("guestId")
      setCurrentOwnerId(ownerId);
      try {
        const response = await fetch(`/api/cart?ownerId=${ownerId}`);

        const items = response.ok ? await response.json() : [];
        // console.log(items)
        setCartItems(items);

        const totalQty = items.reduce((s, it) => s + (it.qty || 0), 0);
        setTotalQty(totalQty);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchCart();

    const updateHandler = () => fetchCart();
    window.addEventListener("cart-updated", updateHandler);
    return () => window.removeEventListener("cart-updated", updateHandler);
  }, [status]);

  useEffect(() => {
    const mergeCart = async () => {
      const guestId = localStorage.getItem("guestId");
      const userId = session?.user?.id;

      if (guestId && userId) {
        try {
          const res = await fetch("/api/cart/merge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ guestId, userId }),
          });

          if (res.ok) {
            localStorage.removeItem("guestId");
            window.dispatchEvent(new Event("cart-updated"));
          } else {
            console.error(await res.json());
          }
        } catch (error) {
          console.error("Error merging cart :", error);
        }
      }
    };

    if (status === "authenticated" && session?.user?.id) mergeCart();
  }, [status, session]);


  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
    ${isScrolled ? "bg-zinc-900/95 backdrop-blur-lg shadow-lg py-5" : "bg-zinc-900/80 backdrop-blur-md py-5"}`}>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-3xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-0% to-purple-500 font-clash-display font-semibold">
            imaginary
          </Link>

          {/* Desktop Navigation */}
          <div className="flex items-center space-x-2 lg:space-x-4 text-base md:text-lg lg:text-xl font-clash-display font-medium">
            <div className="hidden md:flex">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/products">Products</NavLink>
              {session && <NavLink href="/dashboard/add-product">Add Product</NavLink>}

              {session ? (
                <button onClick={() => signOut()} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 lg:px-6 py-2 rounded-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap ml-4">Logout</button>
              ) : (
                <Link href="/login" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 lg:px-6 py-2 rounded-md transition-all transform hover:-translate-y-0.5 whitespace-nowrap ml-1">Login</Link>
              )}
            </div>

            {/* add to cart btn */}
            <button
              onClick={() => { setIsMenuOpen(false); setIsCartOpen(!isCartOpen) }}
              className="relative hover:bg-zinc-700 text-white px-2.5 py-2 rounded-full transition-all transform  whitespace-nowrap ml-2 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative lucide lucide-shopping-cart-icon lucide-shopping-cart">
                <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              {
                totalQty > 0 &&
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full size-fit min-w-5 min-h-5 flex items-center justify-center text-xs font-bold">
                  {totalQty}
                </span>
              }
            </button>

            {/* burger btn */}
            <button
              onClick={() => { setIsCartOpen(false); setIsMenuOpen(!isMenuOpen) }}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors focus:outline-none"
            >
              {!isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-800/95 backdrop-blur-lg border-t border-zinc-700">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="py-2 space-y-1">
              <Link
                href="/products"
                onClick={() => setIsMenuOpen(false)}
                className="block text-zinc-300 hover:bg-zinc-700 hover:text-white px-3 py-3 rounded-md text-base transition-colors"
              >
                Products
              </Link>
              {session && (
                <Link
                  href="/dashboard/add-product"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-zinc-300 hover:bg-zinc-700 hover:text-white px-3 py-3 rounded-md text-base transition-colors"
                >
                  Add Product
                </Link>
              )}
              {session ? (
                <button
                  onClick={() => { signOut(); setIsMenuOpen(false); }}
                  className="w-full text-left bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-3 rounded-md text-base transition-colors"
                >
                  Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-3 rounded-md text-base transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* cart */}
      {isCartOpen && (
        <CartModal cartItems={cartItems} currentOwnerId={currentOwnerId} />
      )}
    </nav>
  );
}