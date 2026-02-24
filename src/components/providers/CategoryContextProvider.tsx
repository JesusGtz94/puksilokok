import { CategoryModalContext } from "@/context/createCategoryModalContext";
import { ReactNode, useState } from "react";

export const CategoryContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <CategoryModalContext.Provider value={{ isOpen, onOpen, onClose }}>
      {children}
    </CategoryModalContext.Provider>
  );
};
