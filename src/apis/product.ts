async function getAllProduct() {
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/products",
    );

    const { data } = await response.json();
    return data;
  } catch (e) {
    console.error(e);
    return;
  }
}

export default getAllProduct;
export async function getSingleProduct(id : string) {
  try {
    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );

    const { data } = await response.json();
    return data;
  } catch (e) {
    console.error(e);
    return;
  }
}

