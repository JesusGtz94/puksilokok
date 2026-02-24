import { CategoryModalContext } from "@/context/createCategoryModalContext";
import { useContext } from "react";

export const useCreateCategoryModal = () => {
  const context = useContext(CategoryModalContext);

  if (!context) {
    throw new Error(
      "useCreateCategoryModal must be used inside the CategoryContextProvider",
    );
  }

  return context;
};
