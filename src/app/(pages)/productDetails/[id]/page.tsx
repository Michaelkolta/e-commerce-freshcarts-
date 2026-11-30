import { getSingleProduct } from "@/apis/product";
import CardBtn from "@/app/_components/CardBtn/CardBtn";
import { Product } from "@/types/product.type";
import { RxStarFilled } from "react-icons/rx";

const ProductDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const data: Product = await getSingleProduct(id);

  return (
    <div className="my-12 w-full md:w-[90%] px-5">
      <div className="grid grid-cols-12  gap-3">
        <div className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3 ">
          <div>
            <img src={data.imageCover} className="w-full" alt="" />
          </div>
        </div>
        <div className="my-3 col-span-12 sm:col-span-6 md:col-span-8 lg:col-span-9">
          <h1 className="text-2xl font-bold text-green-500"> {data.title}</h1>
          <p className="text-gray-500 text-lg">{data.description}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <RxStarFilled
                key={index}
                className={
                  index < Math.round(data.ratingsAverage)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }
              />
            ))}
            <span>{data.ratingsAverage}</span>
          </div>{" "}
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex flex-wrap gap-5">
              {data.priceAfterDiscount > 0 &&
              data.priceAfterDiscount < data.price ? (
                <>
                  <p className="text-green-500">
                    {data.priceAfterDiscount} EGP
                  </p>

                  <p className="line-through text-gray-400">{data.price} EGP</p>
                </>
              ) : (
                <p className="text-green-500">{data.price} EGP</p>
              )}
            </div>
          </div>
          <div>
            <CardBtn id={data._id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
