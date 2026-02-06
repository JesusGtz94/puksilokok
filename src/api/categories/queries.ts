import { useQuery } from "@tanstack/react-query";
import { getCategories, getCategoryByName } from "./categoriesApi";

export const useGetCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(300),
  });
};

export const useGetCategoryByName = (name?: string) => {
  return useQuery({
    queryKey: ["categories", name],
    queryFn: () => getCategoryByName(name || ""),
    enabled: !!name,
  });
};
