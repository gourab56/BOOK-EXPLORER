// src/api.js
export async function fetchBooks({ page = 1, limit = 12, title, rating, minPrice, maxPrice, inStock }) {
  const params = new URLSearchParams();

  params.append("page", page);
  params.append("limit", limit);

  if (title) params.append("title", title);
  if (rating) params.append("rating", rating);
  if (minPrice) params.append("minPrice", minPrice);
  if (maxPrice) params.append("maxPrice", maxPrice);
  if (inStock !== "") params.append("inStock", inStock);

  const res = await fetch(`/api/books?${params.toString()}`);
  return res.json();
}
