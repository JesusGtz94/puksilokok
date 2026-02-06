import { Product, updateProduct } from "@/api";
import { deleteImage, uploadImage } from "@/api/storage/storageApi";
import { toaster } from "@/components/ui/toaster";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { LoadedFile } from "@/pages/CreateProductForm";
import { queryClient } from "@/queryClient";
import { MutationOptions, useMutation } from "@tanstack/react-query";

export const useUpdateProduct = (
  queryParams?: MutationOptions<
    Product,
    unknown,
    Omit<Product, "images" | "titleLower"> & { images: LoadedFile[] }
  >,
) => {
  return useMutation({
    mutationFn: async ({ images, id, ...product }) => {
      const imgUrls: string[] = [];
      for (const image of images) {
        //if the image has a file, upload it
        if (image.file) {
          const url = await uploadImage(image.file, `product-images/${id}`, {
            onError: (file) =>
              toaster.error({
                title: "No se pudo obtener la url del archivo " + file.name,
              }),
          });
          if (url) imgUrls.push(url);
          continue;
        }
        //if the image has a remove flag, remove it
        if (image.remove) {
          await deleteImage(image.src);
          continue;
        }
        //if the is an old image, add it
        if (image.src && !image.file) {
          imgUrls.push(image.src);
        }
      }

      await updateProduct(
        {
          images: imgUrls,
          titleLower: product.title.toLowerCase().trim(),
          ...product,
        },
        id,
      );
      queryClient.removeQueries({ queryKey: QUERY_KEYS.products });
      queryClient.removeQueries({ queryKey: QUERY_KEYS.product(id) });
      return {
        ...product,
        titleLower: product.title.toLowerCase(),
        images: imgUrls,
        id,
      };
    },
    ...queryParams,
  });
};
