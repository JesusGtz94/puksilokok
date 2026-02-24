import { db } from "@/firebase";
import {
  addDoc,
  arrayRemove,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { Category } from "./types";
import { getProducts } from "../products/productsApi";
import { Product } from "../products";

export const createCategory = async (
  cat: Omit<Category, "id" | "nameLower">,
): Promise<Omit<Category, "nameLower">> => {
  const ref = collection(db, "categories");
  const snapshot = await addDoc(ref, {
    name: cat.name,
    nameLower: cat.name.toLowerCase().trim().replace(/\s+/g, ""),
  });
  return {
    ...cat,
    id: snapshot.id,
  };
};

export const getCategories = async (itemsPerPage: number = 5) => {
  const ref = collection(db, "categories");
  const q = query(ref, orderBy("nameLower", "asc"), limit(itemsPerPage));
  const snapshots = await getDocs(q);
  const categories = snapshots.docs.map((snap) => ({
    ...snap.data(),
    id: snap.id,
  })) as Category[];

  const lastSnapshot = snapshots.docs[snapshots.docs.length - 1];

  return { categories, lastDoc: lastSnapshot };
};

export const getCategoryByName = async (name: string) => {
  const ref = collection(db, "categories");
  const q = query(ref, where("nameLower", "==", name));
  const snapshots = await getDocs(q);
  const categories = snapshots.docs.map((snap) => ({
    ...snap.data(),
    id: snap.id,
  })) as Category[];

  if (categories.length === 0) {
    throw new Error("Category not found");
  }

  return categories[0];
};

export const updateCategory = async (
  fields: Omit<Category, "id">,
  id: string,
) => {
  const ref = doc(db, "categories", id);
  const nameLower = fields.name.toLowerCase().trim().replace(/\s+/g, "");
  await updateDoc(ref, {
    ...fields,
    nameLower,
  });
  return { ...fields, id, nameLower };
};

export const deleteCategory = async (id: string) => {
  const catRef = doc(db, "categories", id);

  let hasMore = true;
  let products: Product[] = [];
  let lastDoc = null;

  while (hasMore) {
    const snapshot = await getProducts({
      categoryId: id,
      itemsPerPage: 1,
      lastDoc,
    });

    if (!snapshot.products.length) {
      hasMore = false;
      break;
    }

    products = [...products, ...snapshot.products];
    lastDoc = snapshot.lastDoc;
  }

  for (const product of products) {
    const ref = doc(db, "products", product.id);
    await updateDoc(ref, {
      categories: arrayRemove(id),
    });
  }

  await deleteDoc(catRef);
};
