import { ProductForm } from "@/components/organisms/ProductForm";
import { useGetProduct } from "@/hooks/useGetProduct";
import { useParams } from "react-router";

export const EditProductForm = () => {
  const { id } = useParams();
  const { data, isLoading } = useGetProduct(id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <ProductForm
      onAddImages={console.log}
      onRemoveImage={console.log}
      onSubmit={(values: any) =>
        new Promise((res) => {
          console.log(values);
          res();
        })
      }
      setImages={console.log}
      images={data?.images || []}
      defaultValues={{
        category: data?.category || "",
        desc: data?.desc || "",
        price: data?.price || "",
        promotionPrice: data?.promotionPrice || "",
        subCategory: data?.subcategory || "",
        title: data?.title || "",
      }}
    />
  );
};
