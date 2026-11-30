import { Card, CardContent } from "@/components/ui/card";
import { RxStarFilled } from "react-icons/rx";
import { RiAddCircleFill } from "react-icons/ri";
import React from "react";
import { Product } from "@/types/product.type";
import Link from "next/link";
import CardBtn from "../CardBtn/CardBtn";


const HomeCard = ({ product }: { product: Product }) => {
  return (
    <div className="products col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 ">
      <div>
        <Card className="p-2 w-full">
          <CardContent className="p-0">
            <Link href={`/productDetails/${product.id}`}>
              <img
                src={product.imageCover}
                className="w-full"
                alt={product.title}
              />
            </Link>
            <p className="my-2 text-green-500 ">{product.category.name}</p>
            <p className="text-l ">
              {product.title.split(" ").slice(0, 3).join(" ")}
            </p>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }, (_, index) => (
                <RxStarFilled
                  key={index}
                  className={
                    index < Math.round(product.ratingsAverage)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }
                />
              ))}
              <span>{product.ratingsAverage}</span>
            </div>{" "}
            <div className="flex flex-wrap justify-between items-center">
              <div className="flex flex-wrap gap-5">
                {product.priceAfterDiscount > 0 &&
                product.priceAfterDiscount < product.price ? (
                  <>
                    <p className="text-green-500">
                      {product.priceAfterDiscount} EGP
                    </p>

                    <p className="line-through text-gray-400">
                      {product.price} EGP
                    </p>
                  </>
                ) : (
                  <p className="text-green-500">{product.price} EGP</p>
                )}
              </div>
              <div>
                <button className="w-full cursor-pointer  ">
                  <CardBtn id={product.id} />
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HomeCard;
