import { getProducts } from "@/api/products/productsApi";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { useInfiniteQuery } from "@tanstack/react-query";
import { QueryDocumentSnapshot } from "firebase/firestore";

export const useGetProducts = (params?: {
  itemsPerPage?: number;
  categoryId?: string;
}) => {
  return useInfiniteQuery({
    queryKey: [...QUERY_KEYS.products, { categoryId: params?.categoryId }],
    initialPageParam: null,
    queryFn: ({ pageParam }: { pageParam: QueryDocumentSnapshot | null }) =>
      getProducts({
        itemsPerPage: params?.itemsPerPage,
        lastDoc: pageParam,
        categoryId: params?.categoryId,
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage.products.length) {
        return lastPage.lastDoc;
      }
      return null;
    },
    select: (data) => data.pages.map((page) => page.products).flat(),
  });
};
