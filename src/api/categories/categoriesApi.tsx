import { db } from "@/firebase";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { Category } from "./types";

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
  fields: Partial<Omit<Category, "id">>,
  id: string,
) => {
  const ref = doc(db, "categories", id);
  await updateDoc(ref, fields);

  return id;
};
