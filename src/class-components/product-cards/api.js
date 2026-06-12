export function getProducts(limit = 12, skip = 0) {
  return fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`).then(
    (res) => {
      if (!res.ok) {
        throw new Error('error');
      }
      return res.json();
    },
  );
}

export function getProductById(id) {
  return fetch(`https://dummyjson.com/products/${id}`).then((res) => {
    if (!res.ok) {
      throw new Error('error');
    }
    return res.json();
  });
}
