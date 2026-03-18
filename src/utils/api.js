import { build } from "@apollo/client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "http://dummyjson.com" }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => {
        return "products";
      },
    }),
    getProductDetails: builder.query({
      query: (id) => {
        return `products/${id}`;
      },
      providesTags: (result, error, arg) => [{ type: "Product", id: arg.id }],
    }),
  }),
});

export const { useGetProductsQuery, useGetProductDetailsQuery } = api;
