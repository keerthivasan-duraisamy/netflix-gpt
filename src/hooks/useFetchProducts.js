import { useState, useEffect } from "react";
import { API_BASE_URLS, API_ENDPOINTS } from "../utils/constants";

const useFetchProducts = (categoryName) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    const fetchProducts = async () => {
      const apiUrl =
        !categoryName || categoryName === "all"
          ? `${API_ENDPOINTS.PRODUCTS}/?limit=41`
          : `${API_ENDPOINTS.PRODUCTS}/category/${categoryName}`;

      try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data?.products || []);
      } catch (err) {
        console.error("Fetch Error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  return { products, isLoading, error };
};

export default useFetchProducts;
