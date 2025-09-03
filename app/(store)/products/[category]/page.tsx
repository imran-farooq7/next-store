import ProductCard from "@/components/product-card";
import { categories, productsList } from "@/data/products";
import Link from "next/link";

const CategoryDetailsPage = async ({
  params,
}: {
  params: Promise<{ category: string }>;
}) => {
  const { category } = await params;
  const getCategory = categories.find((cat) => cat.slug === category);
  const products = productsList.filter(
    (product) => product.category === category
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl text-emerald-500 font-bold mb-3">
        {getCategory?.name}
      </h1>
      <p className="text-emerald-400 text-lg">
        Explore our premium quality of {getCategory?.name} built to elevate your
        lifestyle.
      </p>
      <div className="grid grid-cols md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-15 text-center">
        <Link href={"/products"} className="text-emerald-500 text-center">
          Back to all categories
        </Link>
      </div>
    </div>
  );
};

export default CategoryDetailsPage;
