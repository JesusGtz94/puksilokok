import { Category } from "@/api/categories";
import {
  useDeleteCategory,
  useUpdateCategory,
} from "@/api/categories/mutations";
import { useGetCategories } from "@/api/categories/queries";
import { DeleteCategoryModal } from "@/components/organisms/DeleteCategoryModal";
import { useCreateCategoryModal } from "@/hooks/useCreateCategoryModal";
import { useUser } from "@/hooks/useUser";
import { colors } from "@/theme";
import {
  Button,
  Container,
  Flex,
  Heading,
  Input,
  Spinner,
  Table,
  Text,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { TbPencil, TbX, TbTrash } from "react-icons/tb";
import { TbDeviceFloppy } from "react-icons/tb";

export const CategoriesManager = () => {
  const { user } = useUser();
  const { data, isLoading } = useGetCategories();
  const { mutate, isPending } = useUpdateCategory();
  const { mutate: deleteMutate, isPending: deleteIsPending } =
    useDeleteCategory();
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const { onOpen } = useCreateCategoryModal();

  const [categoryName, setCategoryName] = useState("");
  const [editCategory, setEditCategory] = useState<Category | null>(null);

  const filteredCategories = useMemo(() => {
    if (!data?.categories) return [];

    if (!categoryName) return data.categories;

    return data.categories.filter((category) =>
      category.nameLower.includes(
        categoryName.toLowerCase().trim().replace(/\s+/g, ""),
      ),
    );
  }, [data?.categories, categoryName]);

  if (!user) {
    return (
      <Container>
        <Text>Debes iniciar sesión para acceder a esta página</Text>
      </Container>
    );
  }

  const handleUpdateCategory = () => {
    editCategory &&
      mutate({
        fields: { name: editCategory.name, nameLower: editCategory.nameLower },
        id: editCategory.id,
      });
    setEditCategory(null);
  };

  const loading = isPending || deleteIsPending || isLoading;

  return (
    <Container minH={"70dvh"}>
      <Heading mb={6}>Gestión de categorías</Heading>
      <Input
        placeholder="Buscar categoría"
        mb={6}
        value={categoryName}
        onChange={(e) => setCategoryName(e.target.value)}
      />
      <Flex justifyContent={"flex-end"}>
        <Button
          onClick={onOpen}
          mb={"8px"}
          variant={"ghost"}
          fontWeight={"semibold"}
          color={colors.darkPink}
        >
          + Añadir categoría
        </Button>
      </Flex>
      <Table.Root size="sm" variant="outline" bg={colors.cream}>
        <Table.Header bg={colors.creamMedium}>
          <Table.Row>
            <Table.ColumnHeader color={colors.darkPink}>
              Categoría
            </Table.ColumnHeader>
            <Table.ColumnHeader color={colors.darkPink} textAlign="end">
              Acciones
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {isLoading && (
            <Table.Row>
              <Table.Cell>Cargando...</Table.Cell>
            </Table.Row>
          )}

          {!isLoading && !filteredCategories.length && (
            <Table.Row>
              <Table.Cell>No hay categorías</Table.Cell>
            </Table.Row>
          )}

          {filteredCategories?.map((item, i) => {
            const isEditing = editCategory?.id === item.id;

            const handleEditClick = () => {
              if (isPending) return;
              if (isEditing) {
                return setEditCategory(null);
              }
              setEditCategory(item);
            };

            return (
              <Table.Row
                key={item.id}
                bg={i % 2 === 0 ? colors.cream : colors.creamMedium}
              >
                <Table.Cell>
                  <Flex align={"center"} gap={"4px"}>
                    {isEditing ? (
                      <Input
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleUpdateCategory();
                          }

                          if (e.key === "Escape") {
                            setEditCategory(null);
                          }
                        }}
                        placeholder="Nombre de la categoría"
                        value={editCategory?.name}
                        onChange={(e) =>
                          setEditCategory({ ...item, name: e.target.value })
                        }
                        size={"xs"}
                        w={"30%"}
                        minW={"150px"}
                      />
                    ) : (
                      <Text>{item.name}</Text>
                    )}
                  </Flex>
                </Table.Cell>

                <Table.Cell
                  textAlign="end"
                  display={"flex"}
                  justifyContent={"flex-end"}
                >
                  {!isEditing && (
                    <Flex gap={"4px"}>
                      <Flex
                        color={"white"}
                        bg={"red.700"}
                        h={"40px"}
                        w={"40px"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        borderRadius={"md"}
                        cursor={"pointer"}
                        _hover={{ bgColor: colors.brown }}
                        transition="all 0.2s ease"
                        onClick={() => setCategoryToDelete(item)}
                      >
                        {loading ? (
                          <Spinner size={"xs"} />
                        ) : (
                          <TbTrash size={"20px"} />
                        )}
                      </Flex>
                      <Flex
                        color={"white"}
                        bg={colors.darkBrown}
                        h={"40px"}
                        w={"40px"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        borderRadius={"md"}
                        cursor={"pointer"}
                        _hover={{ bgColor: colors.brown }}
                        transition="all 0.2s ease"
                        onClick={handleEditClick}
                      >
                        {loading ? (
                          <Spinner size={"xs"} />
                        ) : (
                          <TbPencil size={"20px"} />
                        )}
                      </Flex>
                    </Flex>
                  )}
                  {isEditing ? (
                    <Flex gap={"4px"}>
                      <Flex
                        color={"white"}
                        bg={"red.700"}
                        h={"40px"}
                        w={"40px"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        borderRadius={"md"}
                        cursor={"pointer"}
                        _hover={{ bgColor: "red.800" }}
                        transition="all 0.2s ease"
                        onClick={handleEditClick}
                      >
                        <TbX size={"20px"} />
                      </Flex>
                      <Flex
                        color={"white"}
                        bg={"blue.700"}
                        h={"40px"}
                        w={"40px"}
                        alignItems={"center"}
                        justifyContent={"center"}
                        borderRadius={"md"}
                        cursor={"pointer"}
                        _hover={{ bgColor: "blue.800" }}
                        transition="all 0.2s ease"
                        onClick={handleUpdateCategory}
                      >
                        <TbDeviceFloppy size={"20px"} />
                      </Flex>
                    </Flex>
                  ) : null}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
      <DeleteCategoryModal
        categoryName={categoryToDelete?.name}
        onClose={() => setCategoryToDelete(null)}
        onDelete={() => {
          categoryToDelete && deleteMutate(categoryToDelete?.id);
          setCategoryToDelete(null);
        }}
      />
    </Container>
  );
};
