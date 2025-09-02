import { categories } from "@/data/products";

const CategoryDetailsPage = async ({
  params,
}: {
  params: Promise<{ category: string }>;
}) => {
  const { category } = await params;
  const getCategory = categories.find((cat) => cat.slug === category);
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl text-emerald-500 font-bold mb-3">
        {getCategory?.name}
      </h1>
      <p className="text-emerald-400 text-lg">
        Explore our premium quality of {getCategory?.name} built to elevate your
        lifestyle.
      </p>
    </div>
  );
};

export default CategoryDetailsPage;
