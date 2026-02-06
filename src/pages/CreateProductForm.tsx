import { FileUploadRoot, FileUploadTrigger } from "@/components/ui/file-upload";
import {
  Box,
  Button,
  Center,
  Container,
  createListCollection,
  Field,
  Flex,
  Heading,
  Image,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
  SimpleGrid,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import { HiUpload, HiXCircle } from "react-icons/hi";
import * as Yup from "yup";
import { useEffect, useMemo, useState } from "react";
import { CustomInput } from "@/components/atoms";
import { toaster } from "@/components/ui/toaster";
import { useCreateProduct } from "@/hooks/useCreateProduct";
import { compressImage, convertFileToWebP } from "@/utils/images";
import { colors } from "@/theme";
import { useGetCategories } from "@/api/categories/queries";
import { useCreateCategory } from "@/api/categories/mutations";
import { useNavigate, useParams } from "react-router";
import { useGetProduct } from "@/hooks/useGetProduct";
import { useUpdateProduct } from "@/hooks/useUpdateProduct";
import { TbArrowBackUp } from "react-icons/tb";

const ProductSchema = Yup.object().shape({
  title: Yup.string().required("Debes añadir un título"),
  desc: Yup.string(),
  categories: Yup.array(),
  price: Yup.string()
    .matches(
      /^(0|[1-9]\d*)(\.\d+)?$/,
      "El precio debe ser un número positivo sin ceros a la izquierda",
    )
    .required("El precio es obligatorio"),
});

export type LoadedFile = {
  file?: File;
  remove?: boolean;
  src: string;
  name: string;
};

const FIELDS = [
  { name: "title", label: "Titulo", required: true },
  { name: "price", label: "Precio", required: true },
  { name: "desc", label: "Descripción", required: false },
] as const;

export const CreateProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [uploadConfirmed, setUploadConfirmed] = useState(false);
  const { data: product, isLoading } = useGetProduct(id);
  const { mutate, isPending: createPending } = useCreateProduct({
    onSuccess: () => {
      toaster.success({ title: "Producto creado correctamente!" });
      setLoadedFiles([]);
      resetForm();
    },
  });

  const { mutate: updateProduct, isPending: updatePending } = useUpdateProduct({
    onSuccess: () => {
      toaster.success({ title: "Producto actualizado correctamente!" });
      setLoadedFiles([]);
      resetForm();
      navigate("/product/" + product?.id);
    },
  });

  const isPending = createPending || updatePending;

  const [loadedFiles, setLoadedFiles] = useState<LoadedFile[]>([]);
  const [loadingImages, setLoadingImages] = useState(false);
  const [imgProgress, setImgProgress] = useState({ current: 0, total: 0 });

  const { errors, touched, handleChange, values, handleSubmit, resetForm } =
    useFormik({
      initialValues: {
        title: "",
        desc: "",
        categories: [] as string[],
        price: "",
      },
      validationSchema: ProductSchema,
      validateOnBlur: true,
      onSubmit: (formData) => {
        if (!product?.id) {
          mutate({
            ...formData,
            price: Math.round(parseFloat(formData.price) * 100),
            images: loadedFiles.filter((f) => f.file).map((f) => f.file!),
          });
        } else {
          updateProduct({
            ...formData,
            price: Math.round(parseFloat(formData.price) * 100),
            images: loadedFiles,
            id: product.id,
          });
        }
      },
    });

  const handleAddImages = async (files: File[]) => {
    setLoadingImages(true);
    const compressed: LoadedFile[] = [];

    for (let i = 0; i < files.length; i++) {
      const imageFile = files[i];
      try {
        setImgProgress({ current: i + 1, total: files.length });
        const webpImg = await convertFileToWebP(imageFile);
        const compressedFile = await compressImage(webpImg);
        compressed.push({
          file: compressedFile,
          src: URL.createObjectURL(compressedFile),
          name: imageFile.name,
        });
      } catch {
        toaster.error({
          title: "Error al añadir la imagen " + imageFile.name,
        });
        continue;
      }
    }

    setLoadedFiles([...loadedFiles, ...compressed]);
    setLoadingImages(false);
  };

  const changeMainImage = (index: number) => {
    const oldMain = loadedFiles[0];
    const newMain = loadedFiles[index];
    const loadedFilesMutable = [...loadedFiles];
    loadedFilesMutable[0] = newMain;
    loadedFilesMutable[index] = oldMain;

    setLoadedFiles(loadedFilesMutable);
  };

  const [newCategory, setNewCategory] = useState("");
  const { data: categories } = useGetCategories();
  const { mutate: addCategory, isPending: addCategoryPending } =
    useCreateCategory({
      onSuccess: () =>
        toaster.success({
          title: "Categoría creada correctamente!",
          closable: true,
        }),
      onError: () =>
        toaster.error({ title: "Error al crear la categoría", closable: true }),
    });

  const categoriesCollection = useMemo(() => {
    return createListCollection({
      items: categories
        ? categories.categories.map(({ id, name }) => ({
            value: id,
            label: name,
          }))
        : [],
    });
  }, [categories]);

  const removeImage = (i: number, isNew?: boolean) => {
    if (isNew) {
      setLoadedFiles(loadedFiles.filter((_, index) => i !== index));
    } else {
      setLoadedFiles(
        loadedFiles.map((f, index) =>
          index === i ? { ...f, remove: true } : f,
        ),
      );
    }
  };

  const cancelRemoveImage = (i: number) => {
    if (loadedFiles[i]?.remove) {
      setLoadedFiles(
        loadedFiles.map((f, index) =>
          index === i ? { ...f, remove: false } : f,
        ),
      );
    }
  };

  useEffect(() => {
    if (product) {
      resetForm({
        values: {
          title: product.title,
          desc: product.desc || "",
          categories: product.categories,
          price: (product.price / 100).toString(),
        },
      });
      setLoadedFiles(product.images?.map((i) => ({ src: i, name: i })) || []);
    }
  }, [product]);

  if (isLoading) {
    return (
      <Center>
        <Spinner size={"xl"} />
      </Center>
    );
  }

  return (
    <Container>
      <Heading mb={6}>
        {product?.id ? "Editar producto" : "Añadir un producto"}
      </Heading>
      {FIELDS.map(({ name, label, required }) => (
        <Box key={name} mt={2}>
          <CustomInput
            name={name}
            label={label}
            required={required}
            textArea={name === "desc"}
            value={values[name]}
            onChange={handleChange}
            invalid={!!errors[name] && touched[name]}
            error={errors[name]}
          />
        </Box>
      ))}

      <Flex mt={4} flexDir={["column", "column", "row"]}>
        {/** SELECT CATEGORY */}
        <Field.Root
          invalid={!!errors.categories && touched.categories}
          width="320px"
          mr={[0, 0, 8]}
          mb={[4, 4, 0]}
        >
          <SelectRoot
            collection={categoriesCollection}
            value={values.categories}
            onValueChange={(e) => {
              handleChange({ target: { value: e.value, name: "categories" } });
            }}
            multiple
          >
            <SelectLabel>Categoría</SelectLabel>
            <SelectTrigger>
              <SelectValueText placeholder="Seleccionar las Categorías" />
            </SelectTrigger>

            <SelectContent position={"absolute"} gap={"2px"}>
              {categoriesCollection.items.map((cat) => {
                const isSelected = values.categories.includes(cat.value);
                return (
                  <SelectItem
                    item={cat}
                    key={cat.value}
                    bg={isSelected ? colors.darkBrown : "white"}
                    color={isSelected ? "white" : colors.darkBrown}
                    borderRadius={"full"}
                    transition={"all 0.2s ease-in-out"}
                    _hover={{
                      bg: isSelected ? undefined : "gray.200",
                    }}
                  >
                    <Text>{cat.label}</Text> {isSelected && "✓"}
                  </SelectItem>
                );
              })}
            </SelectContent>

            <Field.ErrorText>{errors.categories}</Field.ErrorText>
          </SelectRoot>
        </Field.Root>
        <Flex align={"flex-end"} width="320px">
          <CustomInput
            name="category-new"
            label={"Nueva categoría"}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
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
      </Flex>
      {!!values.categories.length && (
        <Text fontWeight={"semibold"} fontSize={"14px"} mt={"16px"} mb={"8px"}>
          Categorias seleccionadas:
        </Text>
      )}
      <Flex gap={"4px"} wrap="wrap">
        {values.categories.map((cat) => (
          <Flex
            key={cat}
            align={"center"}
            color={"white"}
            bg={colors.darkBrown}
            p={"4px"}
            px={"12px"}
            minW={"60px"}
            justifyContent={"center"}
            borderRadius={"full"}
            onClick={() => {
              handleChange({
                target: {
                  value: values.categories.filter((c) => c !== cat),
                  name: "categories",
                },
              });
            }}
            cursor={"pointer"}
          >
            <Text>
              {categories?.categories.find((c) => c.id === cat)?.name}
            </Text>
          </Flex>
        ))}
      </Flex>

      {/** FILE UPLOAD */}
      {!loadingImages ? (
        <FileUploadRoot
          userSelect={"none"}
          accept={"image/*"}
          onFileAccept={(e) => handleAddImages(e.files)}
          maxFiles={10}
          mt={"24px"}
        >
          <FileUploadTrigger asChild>
            <Button variant="outline" size="sm">
              <HiUpload /> Subir Imagen
            </Button>
          </FileUploadTrigger>
        </FileUploadRoot>
      ) : (
        <Center p={8} flexDir={"column"}>
          <Text>
            Procesando imagen {imgProgress.current} de {imgProgress.total}...
          </Text>
          <Spinner size="xl" mt={4} ml={4} />
        </Center>
      )}
      <SimpleGrid
        columns={[2, 3, 4, 5, 6, 7]}
        gap={4}
        mt={8}
        justifyItems={"center"}
      >
        {loadedFiles.map((item, i) => (
          <Flex
            key={item.name + i}
            position={"relative"}
            flexDir={"column"}
            alignItems={"center"}
          >
            <Box
              color={"red.700"}
              onClick={() =>
                item.remove ? cancelRemoveImage(i) : removeImage(i, !!item.file)
              }
              _hover={{ color: "red.800", cursor: "pointer" }}
              display="inline-flex"
              borderRadius="full"
              position={"absolute"}
              top={-4}
              left={-2}
            >
              <Box
                position={"absolute"}
                background={"white"}
                height={5}
                width={5}
                borderRadius={"full"}
                top={2}
                left={2}
              />
              {item.remove ? (
                <TbArrowBackUp size={35} style={{ zIndex: 1 }} />
              ) : (
                <HiXCircle size={35} style={{ zIndex: 1 }} />
              )}
            </Box>
            <Image
              src={item.src}
              width={"90%"}
              aspectRatio={"1/1"}
              objectFit={"cover"}
              borderRadius={"5%"}
              opacity={item.remove ? "0.5" : "1"}
              userSelect={"none"}
              mb={2}
            />
            {!item.remove ? (
              i === 0 ? (
                <Text userSelect={"none"} textAlign={"center"}>
                  Imagen principal
                </Text>
              ) : (
                <Text
                  userSelect={"none"}
                  onClick={() => changeMainImage(i)}
                  _hover={{
                    textDecor: "underline",
                    cursor: "pointer",
                  }}
                  textAlign={"center"}
                >
                  Priorizar
                </Text>
              )
            ) : (
              <Text userSelect={"none"} textAlign={"center"}>
                Imagen eliminada
              </Text>
            )}
          </Flex>
        ))}
      </SimpleGrid>

      <Text textAlign={"center"} fontWeight={"semibold"} mt={"32px"} mb={"8px"}>
        {uploadConfirmed ? "Segura de subir los cambios?" : ""}
      </Text>
      <Flex
        flexDir={["column-reverse", "row", "row"]}
        w={"100%"}
        alignItems={"center"}
        justifyContent={"center"}
        gap={"8px"}
      >
        {!uploadConfirmed ? (
          <Button
            loading={isPending}
            onClick={() => setUploadConfirmed(true)}
            disabled={loadingImages}
            bg={colors.brown}
            width={"80%"}
            borderRadius={"full"}
          >
            {product?.id ? "Actualizar Producto" : "Subir Producto"}
          </Button>
        ) : (
          <>
            <Button
              onClick={() => setUploadConfirmed(false)}
              borderRadius={"full"}
              variant={"outline"}
              minW={"180px"}
              width={"30%"}
            >
              No, cancelar
            </Button>
            <Button
              onClick={() => {
                setUploadConfirmed(false);
                handleSubmit();
              }}
              disabled={loadingImages}
              bg={colors.brown}
              _hover={{ bg: colors.darkBrown }}
              borderRadius={"full"}
              minW={"180px"}
              width={"30%"}
            >
              Si, subir cambios
            </Button>
          </>
        )}
      </Flex>
    </Container>
  );
};
