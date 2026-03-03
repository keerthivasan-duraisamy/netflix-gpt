import { useEffect, useState } from "react";

const useProductDetail = (id) => {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${"https://dummyjson.com/products/" + id}`,
        );

        if (!response.ok) throw new Error("Failed product fetch");

        const data = await response.json();
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  return { product, isLoading, error };
};

export default useProductDetail;
