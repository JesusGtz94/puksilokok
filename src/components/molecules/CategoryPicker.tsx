import { CATEGORIES } from "@/constants/categories";
import { colors } from "@/theme";
import {
  createListCollection,
  Flex,
  Field,
  SelectRoot,
  SelectLabel,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  Button,
  Text,
  Box,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { toaster } from "../ui/toaster";
import { getCategory } from "@/utils/categories";
import { HiTrash } from "react-icons/hi";

type Props = {
  setCategories: (props: {
    categories: string[];
    subcategories: string[];
  }) => void;
  categories: { categories: string[]; subcategories: string[] };
};

const categoriesCollection = createListCollection({
  items: Object.entries(CATEGORIES).map(([key, category]) => ({
    value: key,
    label: category.name,
  })),
});

export const CategoryPicker = ({ categories, setCategories }: Props) => {
  const [selectedCategory, setSelectedCategory] = useState({
    category: "",
    subcategory: "",
  });
  const [showError, setShowError] = useState(false);

  const handleRemove = (index: number) => {
    const newCategories = categories.categories.filter((_, i) => i !== index);
    const newSubcategories = categories.subcategories.filter(
      (_, i) => i !== index
    );
    setCategories({
      categories: newCategories,
      subcategories: newSubcategories,
    });
  };

  const handleAdd = () => {
    console.log(selectedCategory);
    if (!selectedCategory.category || !selectedCategory.subcategory) {
      return setShowError(true);
    }

    if (
      categories.subcategories.some(
        (item) => item === selectedCategory.subcategory
      )
    ) {
      return toaster.error({ title: "Categoría Repetida" });
    }

    setCategories({
      categories: [...categories.categories, selectedCategory.category],
      subcategories: [
        ...categories.subcategories,
        selectedCategory.subcategory,
      ],
    });
    setSelectedCategory({ category: "", subcategory: "" });
  };

  const handleSetMain = (i: number) => {
    const newMainCat = categories.categories[i];
    const newMainSub = categories.subcategories[i];

    const mutableCat = [...categories.categories];
    const mutableSub = [...categories.subcategories];

    mutableCat[i] = mutableCat[0];
    mutableSub[i] = mutableSub[0];

    mutableCat[0] = newMainCat;
    mutableSub[0] = newMainSub;

    setCategories({ categories: mutableCat, subcategories: mutableSub });
  };

  const subCategoriesCollection = useMemo(() => {
    if (!selectedCategory.category) {
      setSelectedCategory((oldState) => ({ ...oldState, subcategory: "" }));
      return createListCollection({
        items: [],
      });
    }

    return createListCollection({
      items: Object.entries(
        CATEGORIES[selectedCategory.category as keyof typeof CATEGORIES]
          .subcategories
      ).map(([key, category]) => ({
        value: key,
        label: category.name,
      })),
    });
  }, [selectedCategory.category]);

  return (
    <Box>
      <Flex mt={4} flexDir={["column", "column", "row"]} position={"relative"}>
        {/** SELECT CATEGORY */}
        <Field.Root
          invalid={showError}
          width="320px"
          mr={[0, 0, 8]}
          mb={[4, 4, 0]}
        >
          <SelectRoot
            collection={categoriesCollection}
            value={[selectedCategory.category]}
            onValueChange={(e) => {
              setSelectedCategory({
                category: e.value[0],
                subcategory: "",
              });
              setShowError(false);
            }}
          >
            <SelectLabel>Categoría</SelectLabel>
            <SelectTrigger>
              <SelectValueText placeholder="Selecciona la Categoría" />
            </SelectTrigger>
            <Box position={"relative"} bg={"red"} width={"100%"}>
              <SelectContent position={"absolute"} width={"100%"}>
                {categoriesCollection.items.map((cat) => (
                  <SelectItem item={cat} key={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Box>

            <Field.ErrorText>Debes seleccionar una categoría</Field.ErrorText>
          </SelectRoot>
        </Field.Root>

        {/** SELECT SUBCATEGORY */}
        <Field.Root invalid={showError} width="320px">
          <SelectRoot
            collection={subCategoriesCollection}
            width="320px"
            value={[selectedCategory.subcategory]}
            onValueChange={(e) => {
              setSelectedCategory({
                ...selectedCategory,
                subcategory: e.value[0],
              });
            }}
            disabled={!selectedCategory.category}
          >
            <SelectLabel>Sub-Categoría</SelectLabel>
            <SelectTrigger>
              <SelectValueText placeholder="Selecciona la Sub-Categoría" />
            </SelectTrigger>
            <Box position={"relative"} bg={"red"} width={"100%"}>
              <SelectContent position={"absolute"} width={"100%"}>
                {subCategoriesCollection.items.map((cat) => (
                  <SelectItem item={cat} key={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Box>

            <Field.ErrorText>
              Debes seleccionar una sub-categoría
            </Field.ErrorText>
          </SelectRoot>
        </Field.Root>
        <Button
          mt={[4, 4, 0]}
          ml={[0, 0, 4]}
          onClick={handleAdd}
          bg={colors.creamMedium}
          color={colors.brown}
          alignSelf={["flex-start", "flex-start", "flex-end"]}
          mb={showError ? 7 : 2}
        >
          Añadir
        </Button>
      </Flex>
      <Text mt={2} fontSize={14} fontWeight={"medium"}>
        Categorías agregadas
      </Text>
      {categories.categories.map((item, i) => {
        const { category, subcategory } = getCategory(
          item,
          categories.subcategories[i]
        );
        return (
          <Flex alignItems={"center"} mt={4}>
            <Flex
              key={category.id + subcategory.id}
              title={category.name}
              alignItems={"center"}
              bg={colors.creamMedium}
              justifySelf={"flex-start"}
              pl={4}
              borderRadius={"2xl"}
            >
              <Text>{subcategory.name}</Text>
              <Button
                variant={"plain"}
                color={"red"}
                ml={2}
                onClick={() => handleRemove(i)}
              >
                <HiTrash />
              </Button>
            </Flex>
            {i === 0 ? (
              <Text userSelect={"none"} ml={2} color={colors.brown}>
                Principal
              </Text>
            ) : (
              <Text
                ml={2}
                cursor={"pointer"}
                _hover={{ textDecor: "underline" }}
                color={colors.brown}
                onClick={() => handleSetMain(i)}
              >
                Volver Principal
              </Text>
            )}
          </Flex>
        );
      })}
    </Box>
  );
};
