"use client";
import { useCart } from "@/app/context/cartContext";
import { Product } from "@/data/products";
import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();
  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  return (
    <div
      key={product.id}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white"
    >
      <img
        alt={product.name}
        src={product.image}
        className="aspect-3/4 w-full bg-gray-200 object-cover group-hover:opacity-75 sm:aspect-auto"
      />
      <div className="flex flex-1 flex-col space-y-2 p-4">
        <h3 className="text-lg font-bold text-emerald-700">{product.name}</h3>
        <p className="text-sm">{product.description}</p>
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold text-orange-500">{product.price}$</p>
          <div className="flex items-center justify-between gap-3">
            <Link
              href={"/products/smartphones"}
              className="bg-emerald-500 rounded-full px-4 py-2 text-sm cursor-pointer text-white"
            >
              View details
            </Link>
            <button
              onClick={() => handleAddToCart(product)}
              className="bg-emerald-500 w-10 cursor-pointer rounded-full h-10 flex justify-center items-center"
            >
              <ShoppingCartIcon className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
