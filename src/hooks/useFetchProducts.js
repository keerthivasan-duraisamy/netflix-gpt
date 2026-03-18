import { useState, useEffect } from "react";
import { API_ENDPOINTS } from "../utils/constants";
import axios from "axios";

const useFetchProducts = (categoryName) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const apiUrl =
          !categoryName || categoryName === "all"
            ? `${API_ENDPOINTS.PRODUCTS}/?limit=100`
            : `${API_ENDPOINTS.PRODUCTS}/category/${categoryName}`;

        const response = await axios.get(apiUrl);
        setProducts(response.data?.products || []);
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  return { products, isLoading, error };
};

export default useFetchProducts;
