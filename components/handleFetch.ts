export async function fetchProducts(id?: string) {
  const uri = id
    ? `https://dummyjson.com/products/${id}`
    : "https://dummyjson.com/products";

  const callapi = await fetch(`${uri}`, {
    cache: "force-cache",
  });
  const data = await callapi.json();

  return data;
}
