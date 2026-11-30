 export async function getAllCategories() {
  try {
    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/categories",
    );

    const { data } = await response.json();
    return data;
  } catch (e) {
    console.error(e);
    return;
  }
}