"use client";
import { Category } from "@/types/category.type";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const CategorySilder = ({ categories }: { categories: Category[] }) => {
  return (
    <div className="w-full py-8">
      <h1 className="text-2xl font-bold text-green-500 pb-4">
        <span className="text-black">Shop By</span> Category
      </h1>
      <Swiper
        spaceBetween={16}
        slidesPerView={1.5}
        breakpoints={{
          480: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
      >
        {categories?.map((category: Category) => (
          <SwiperSlide key={category._id}>
            <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="relative h-[200px] overflow-hidden bg-gray-100 sm:h-[200px]">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-fill transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="flex items-center justify-between gap-2 p-4">
                <h3 className="line-clamp-2 text-sm font-semibold text-gray-800 transition-colors group-hover:text-green-600 sm:text-base">
                  {category.name}
                </h3>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                  →
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CategorySilder;
