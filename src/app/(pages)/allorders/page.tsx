import { getUserOrderAction } from "@/paymentAction/order";
import { Order, Product } from "@/types/orders.t";
import Image from "next/image";

const AllOrders = async () => {
  const data: Order[] = await getUserOrderAction();

  const orders = Array.isArray(data) ? data : [];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),transparent_35%),#f8fafc] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Order History
            </p>
            <h1 className="text-3xl font-bold text-emerald-950 sm:text-4xl">
              All Orders
            </h1>
          </div>
          <div className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-medium text-emerald-800 shadow-sm">
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-emerald-200 bg-white py-16 text-center shadow-sm">
            <p className="text-lg font-medium text-slate-700">You have no orders yet.</p>
            <p className="mt-2 text-sm text-slate-500">
              Your purchase history will appear here once you place an order.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order: Order, idx: number) => (
              <div
                key={order._id ?? idx}
                className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-[0_18px_50px_-30px_rgba(16,185,129,0.45)]"
              >
                <div className="flex flex-col gap-4 border-b border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-emerald-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                      Order #{idx + 1}
                    </span>
                    <span className="text-sm text-slate-500">
                      {order.paymentMethodType || "Payment method"}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xl font-bold text-emerald-800">
                      EGP {order.totalOrderPrice}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Unpaid"}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  {order.cartItems.map((item, index: number) => {
                    const product = item.product ?? ({} as Product);

                    return (
                      <div
                        key={item._id ?? index}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 transition-shadow hover:shadow-md"
                      >
                        <div className="overflow-hidden rounded-lg bg-white">
                          <Image
                            src={product.imageCover || "/images/placeholder.png"}
                            alt={product.title || "Order item"}
                            height={200}
                            width={200}
                            className="h-48 w-full object-contain"
                          />
                        </div>

                        <div className="mt-4">
                          <h3 className="text-lg font-semibold text-slate-800">
                            {product.title?.split(" ").slice(0, 3).join(" ") || "Order item"}
                          </h3>
                          <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                            <span>Price</span>
                            <span className="font-semibold text-emerald-700">
                              EGP {item.price}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                            <span>Quantity</span>
                            <span className="font-semibold">{item.count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllOrders;