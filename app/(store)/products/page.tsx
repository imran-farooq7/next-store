import { categories, productsList } from "@/data/products";
import { ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductsPage = () => {
  const categoryImg = (categoryName: string) => {
    const categoryProduct = productsList.find(
      (product) => product.category === categoryName
    );
    return categoryProduct?.image;
  };
  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products/${category.slug}`}
            className="group text-white bg-emerald-500 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:translate-y-[-5px] border-b-4 border-white"
          >
            <div className="h-48 relative overflow-hidden">
              <Image
                src={categoryImg(category.slug)!}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2">{category.name}</h2>
              <p className="text-sm">{category.description}</p>
              <p className="text-sm font-medium text-right items-center mt-4 justify-end flex">
                View products <ChevronRightIcon />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
