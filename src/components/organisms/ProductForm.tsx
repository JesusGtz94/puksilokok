import { FileUploadRoot, FileUploadTrigger } from "@/components/ui/file-upload";
import {
  Box,
  Button,
  Center,
  Container,
  Flex,
  Heading,
  Image,
  SimpleGrid,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useFormik } from "formik";
import { HiUpload, HiXCircle } from "react-icons/hi";
import * as Yup from "yup";
import { useState } from "react";

import { CustomInput } from "@/components/atoms";
import { toaster } from "@/components/ui/toaster";
import { compressImage, convertFileToWebP } from "@/utils/images";
import { colors } from "@/theme";
import { Product } from "@/api";
import { CategoryPicker } from "../molecules";

const ProductSchema = Yup.object().shape({
  title: Yup.string().required("Debes añadir un título"),
  desc: Yup.string().required("Debes añadir una descripción"),
  price: Yup.string()
    .matches(
      /^(0|[1-9]\d*)(\.\d+)?$/,
      "El precio debe ser un número positivo sin ceros a la izquierda"
    )
    .required("El precio es obligatorio"),
  promotionPrice: Yup.string().matches(
    /^(0|[1-9]\d*)(\.\d+)?$/,
    "El precio debe ser un número positivo sin ceros a la izquierda"
  ),
  minAmount: Yup.string().matches(
    /^(0|[1-9]\d*)$/,
    "El precio debe ser un número entero positivo sin ceros a la izquierda"
  ),
});

const FIELDS = [
  { name: "title", label: "Titulo", required: true },
  { name: "desc", label: "Descripción", required: true },
  { name: "price", label: "Precio", required: true },
  { name: "promotionPrice", label: "Precio de Oferta", required: false },
] as const;

type Props = {
  onAddImages: (imgs: File[]) => void;
  onRemoveImage: (index: number) => void;
  setImages: (images: (File | string)[]) => void;
  images: (File | string)[];
  defaultValues?: {
    title: string;
    desc: string;
    price: string;
    promotionPrice: string;
    categories: string[];
    subCategories: string[];
  };
  onSubmit: (
    product: Omit<Product, "id" | "images" | "titleLower">
  ) => Promise<void>;
  isSubmitting?: boolean;
};

export const ProductForm = ({
  onAddImages,
  onRemoveImage,
  setImages,
  images,
  onSubmit,
  defaultValues,
  isSubmitting,
}: Props) => {
  const [loadingImages, setLoadingImages] = useState(false);
  const [imgProgress, setImgProgress] = useState({ current: 0, total: 0 });
  const [categories, setCategories] = useState<{
    categories: string[];
    subcategories: string[];
  }>({ categories: [], subcategories: [] });

  const { errors, touched, handleChange, values, handleSubmit, resetForm } =
    useFormik({
      initialValues: {
        title: defaultValues?.title || "",
        desc: defaultValues?.desc || "",
        price: defaultValues?.price || "",
        promotionPrice: defaultValues?.promotionPrice || "",
      },
      validationSchema: ProductSchema,
      validateOnBlur: true,
      onSubmit: async (formData) => {
        if (Number(formData.price) <= Number(formData.promotionPrice)) {
          toaster.error({
            title: "El precio de oferta debe ser menor al precio real.",
          });
        } else {
          try {
            await onSubmit({ ...formData, category: "", subcategory: "" });
            resetForm();
          } catch {
            toaster.error({
              title: "Ocurrió un error al subir los cambios",
            });
          }
        }
      },
    });

  const handleAddImages = async (files: File[]) => {
    setLoadingImages(true);
    const compressed: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const imageFile = files[i];
      try {
        setImgProgress({ current: i + 1, total: files.length });
        const webpImg = await convertFileToWebP(imageFile);
        const compressedFile = await compressImage(webpImg);
        compressed.push(compressedFile);
      } catch {
        toaster.error({
          title: "Error al añadir la imagen " + imageFile.name,
        });
        continue;
      }
    }

    onAddImages([...compressed]);
    setLoadingImages(false);
  };

  const changeMainImage = (index: number) => {
    const oldMain = images[0];
    const newMain = images[index];
    const loadedFilesMutable = [...images];
    loadedFilesMutable[0] = newMain;
    loadedFilesMutable[index] = oldMain;

    setImages(loadedFilesMutable);
  };

  return (
    <Container>
      <Heading mb={6}>Añadir un producto</Heading>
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

      <CategoryPicker setCategories={setCategories} categories={categories} />

      {/** FILE UPLOAD */}
      {!loadingImages ? (
        <FileUploadRoot
          accept={"image/*"}
          onFileAccept={(e) => handleAddImages(e.files)}
          maxFiles={10}
          mt={4}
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
        {images.map((item, i) => (
          <Flex
            key={typeof item === "string" ? item : item.name + i}
            position={"relative"}
            flexDir={"column"}
            alignItems={"center"}
          >
            <Box
              color={"red.700"}
              onClick={() => onRemoveImage(i)}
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
              <HiXCircle size={35} style={{ zIndex: 1 }} />
            </Box>
            <Image
              src={typeof item === "string" ? item : URL.createObjectURL(item)}
              width={"90%"}
              aspectRatio={"1/1"}
              objectFit={"cover"}
              borderRadius={"5%"}
              mb={2}
            />
            {i === 0 ? (
              <Text textAlign={"center"}>Imagen Principal</Text>
            ) : (
              <Text
                onClick={() => changeMainImage(i)}
                _hover={{
                  textDecor: "underline",
                  cursor: "pointer",
                }}
                textAlign={"center"}
              >
                Priorizar
              </Text>
            )}
          </Flex>
        ))}
      </SimpleGrid>
      <Flex justifyContent={["center", "center", "center", "flex-start"]}>
        <Button
          loading={isSubmitting}
          mt={4}
          onClick={() => handleSubmit()}
          disabled={loadingImages}
          bg={colors.brown}
          width={["80%", "80%", "80%", "xs"]}
        >
          Subir Producto
        </Button>
      </Flex>
    </Container>
  );
};
