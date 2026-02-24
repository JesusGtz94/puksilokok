import { createContext } from "react";

type CategoryModalContextType = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export const CategoryModalContext =
  createContext<CategoryModalContextType | null>(null);
