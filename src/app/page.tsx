import getAllProduct from "@/apis/product";
import { Product } from "@/types/product.type";
import HomeCard from "./_components/HomeCard/HomeCard";

import MainSlider from "./_components/MainSlider/MainSlider";
import Categories from "./_components/Categories/Categories";
const Products = async () => {
  const data: Product[] = await getAllProduct();

  console.log(data);

  return (
    <>
      <MainSlider />
      <Categories />

      <div className="my-10">
        <h1 className="text-3xl text-green-700 mb-5 text-center"></h1>

        <div className="w-full md:w-[90%] mx-auto px-5">
          <h1 className="text-2xl font-bold text-green-500 pb-4">
            <span className="text-black">Featured</span> Products
          </h1>
          <div className="grid grid-cols-12 gap-3">
            {data?.map(function (product: Product, idx: number) {
              return <HomeCard product={product} key={idx} />;
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
