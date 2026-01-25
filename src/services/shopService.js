import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ✅ Cambiá por tu URL REAL (sin .json al final)
const FIREBASE_DB_URL = "https://garezaapp-default-rtdb.firebaseio.com";

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fetchBaseQuery({
    baseUrl: FIREBASE_DB_URL,
  }),
  tagTypes: ["Products", "Categories", "Orders"],
  endpoints: (builder) => ({
    // ---------- CATEGORIES ----------
    getCategories: builder.query({
      query: () => "categories.json",
      transformResponse: (data) => {
        if (!data) return [];
        // data = { c1: {title}, c2:{title} }
        return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
      },
      providesTags: ["Categories"],
    }),

    // ---------- PRODUCTS ----------
    getProducts: builder.query({
      query: () => "products.json",
      transformResponse: (data) => {
        if (!data) return [];
        return Object.keys(data).map((key) => ({ id: key, ...data[key] }));
      },
      providesTags: ["Products"],
    }),

    // ---------- ORDERS (por usuario) ----------
    getOrders: builder.query({
      query: ({ localId }) => `orders/${localId}.json`,
      transformResponse: (data) => {
        if (!data) return [];
        // data = { -Nx: {...}, -Ny: {...} }
        return Object.keys(data)
          .map((key) => ({ id: key, ...data[key] }))
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      },
      providesTags: ["Orders"],
    }),

    // ---------- POST ORDER (por usuario) ----------
    postOrder: builder.mutation({
      query: ({ localId, token, order }) => ({
        // si tu DB requiere auth: agregamos ?auth=token
        url: token
          ? `orders/${localId}.json?auth=${token}`
          : `orders/${localId}.json`,
        method: "POST",
        body: order,
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetProductsQuery,
  useGetOrdersQuery,
  usePostOrderMutation,
} = shopApi;
