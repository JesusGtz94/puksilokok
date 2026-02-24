import {
  Button,
  CloseButton,
  Dialog,
  Flex,
  Portal,
  Text,
} from "@chakra-ui/react";
import { colors } from "@/theme";

type Props = {
  categoryName?: string;
  onClose: () => void;
  onDelete: () => void;
};

export const DeleteCategoryModal = ({
  categoryName,
  onClose,
  onDelete,
}: Props) => {
  return (
    <Dialog.Root
      open={!!categoryName}
      onOpenChange={(e) => {
        if (e.open === false) {
          onClose();
        }
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content py={"16px"}>
            <Dialog.Header>
              <Dialog.Title color={colors.darkBrown}>
                Eliminar categoría
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body color={colors.darkBrown}>
              <Flex flexDir={"column"} gap={"8px"}>
                <Text textAlign={"center"}>
                  ¿Estás segura de que quieres eliminar la categoría "
                  {categoryName}"?
                </Text>
                <Text fontWeight={"bold"} textAlign={"center"}>
                  Esta acción no se puede deshacer.
                </Text>
              </Flex>
            </Dialog.Body>
            <Dialog.Footer>
              <Button
                onClick={onClose}
                variant="ghost"
                color={colors.darkBrown}
              >
                Cancelar
              </Button>
              <Button
                onClick={onDelete}
                bg={"red.700"}
                _hover={{
                  bg: "red.800",
                }}
              >
                Eliminar
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
