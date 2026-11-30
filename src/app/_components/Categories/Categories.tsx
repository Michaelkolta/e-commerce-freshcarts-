import React from "react";
import { getAllCategories } from "@/apis/category";
import { Category } from "@/types/category.type";
import CategorySilder from "../CategorySlider/CategorySilder";

const Categories = async () => {
  const data: Category[] = await getAllCategories();
  console.log(data);

  return (
    <div className="mx-auto w-full px-5 md:w-[90%]">
      <CategorySilder categories={data} />
    </div>
  );
};

export default Categories;
