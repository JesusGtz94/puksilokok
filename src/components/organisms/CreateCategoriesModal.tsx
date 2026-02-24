import { useCreateCategoryModal } from "@/hooks/useCreateCategoryModal";
import { Button, CloseButton, Dialog, Flex, Portal } from "@chakra-ui/react";
import { CustomInput } from "../atoms";
import { useCreateCategory } from "@/api/categories/mutations";
import { toaster } from "../ui/toaster";
import { useState } from "react";
import { colors } from "@/theme";

export const CreateCategoriesModal = () => {
  const { isOpen, onClose } = useCreateCategoryModal();
  const [newCategory, setNewCategory] = useState("");

  const { mutate: addCategory, isPending: addCategoryPending } =
    useCreateCategory({
      onSuccess: () => {
        toaster.success({
          title: "Categoría creada correctamente!",
          closable: true,
        });
        onClose();
      },
      onError: () =>
        toaster.error({ title: "Error al crear la categoría", closable: true }),
    });
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(e) => {
        if (e.open === false) {
          onClose();
          setNewCategory("");
        }
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content py={"16px"}>
            <Dialog.Header>
              <Dialog.Title color={colors.darkBrown}>
                Añadir categoría
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body color={colors.darkBrown}>
              <Flex align={"flex-end"}>
                <CustomInput
                  name="category-new"
                  label={"Nombre de la categoría"}
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  onPressEnter={() => {
                    addCategory({ name: newCategory });
                    setNewCategory("");
                  }}
                />
                <Button
                  bg={colors.darkBrown}
                  ml={"16px"}
                  onClick={() => {
                    addCategory({ name: newCategory });
                    setNewCategory("");
                  }}
                  disabled={!newCategory}
                  loading={addCategoryPending}
                >
                  Añadir
                </Button>
              </Flex>
            </Dialog.Body>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
