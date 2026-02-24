import { useMutation } from "@tanstack/react-query";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "./categoriesApi";
import { queryClient } from "@/queryClient";
import { Category } from "./types";
import { DocumentData } from "firebase/firestore";
import { QUERY_KEYS } from "@/constants/queryKeys";

export const useCreateCategory = (props?: {
  onSuccess?: () => void;
  onError?: () => void;
}) => {
  return useMutation({
    mutationFn: (cat: Omit<Category, "id" | "nameLower">) =>
      createCategory(cat),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({
        queryKey: ["category-name"],
      });
      props?.onSuccess?.();
    },
    onError: () => props?.onError?.(),
  });
};

export const useUpdateCategory = (props?: {
  onSuccess?: () => void;
  onError?: () => void;
}) => {
  return useMutation({
    mutationFn: (params: { fields: Omit<Category, "id">; id: string }) =>
      updateCategory(params.fields, params.id),
    onSuccess: (res, variables) => {
      queryClient.setQueryData(
        ["categories"],
        (oldData: { categories: Category[]; lastDoc: DocumentData }) => {
          return {
            categories: oldData?.categories?.map((cat) =>
              cat.id === res.id ? res : cat,
            ),
            lastDoc: oldData.lastDoc,
          };
        },
      );
      queryClient.invalidateQueries({
        queryKey: ["category-name", variables.fields.nameLower],
      });
      props?.onSuccess?.();
    },
    onError: () => props?.onError?.(),
  });
};

export const useDeleteCategory = (props?: {
  onSuccess?: () => void;
  onError?: () => void;
}) => {
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: (_, params) => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      queryClient.invalidateQueries({
        queryKey: [...QUERY_KEYS.products, { categoryId: params }],
      });
      props?.onSuccess?.();
    },
    onError: () => props?.onError?.(),
  });
};
