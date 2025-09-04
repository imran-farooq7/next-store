"use client";
import { useCart } from "@/app/context/cartContext";
import {
  ChevronDownIcon,
  SearchIcon,
  ShoppingCart,
  TvIcon,
  User2,
} from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const { itemCount } = useCart();
  return (
    <nav className="sticky bg-emerald-500 shadow-md py-4 z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link href={"/"} className="capitalize font-bold text-2xl text-white">
            N Store
          </Link>
          <div className="hidden md:block basis-1/2 mx-8">
            <form className="group relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full bg-white/30 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder:text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white/50 transition duration-300"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-2 rounded-full  transition"
              >
                <SearchIcon />
              </button>
            </form>
          </div>
          <div className="hidden md:flex space-x-4 items-center">
            <div className="group">
              <button className="text-white p-2 hover:text-emerald-600 transition-colors rounded-full hover:bg-white flex items-center">
                <TvIcon />
                <span className="ml-2">Products</span>
                <ChevronDownIcon className="ml-1" />
              </button>
            </div>
            <Link
              href={"/cart"}
              className="text-white relative p-2 hover:text-emerald-600 transition-colors rounded-full hover:bg-white flex items-center"
            >
              <ShoppingCart />
              <span className="absolute rounded-full text-sm w-5 h-5 flex items-center justify-center -right-2.5 -top-[1px] bg-white text-emerald-500 font-bold">
                {itemCount}
              </span>
            </Link>
            <Link
              href={"/cart"}
              className="text-white p-2 hover:text-emerald-600 transition-colors rounded-full hover:bg-white flex items-center"
            >
              <User2 className="text-2xl" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
