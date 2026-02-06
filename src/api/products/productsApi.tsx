import { db } from "@/firebase";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryDocumentSnapshot,
  startAfter,
  updateDoc,
  where,
} from "firebase/firestore";
import { Product } from "./types";

export const createProduct = async (
  product: Omit<Product, "id" | "titleLower">,
): Promise<Product> => {
  const ref = collection(db, "products");
  const snapshot = await addDoc(ref, {
    ...product,
    titleLower: product.title.toLowerCase().trim(),
  });

  return {
    ...product,
    titleLower: product.title.toLowerCase().trim(),
    id: snapshot.id,
  };
};

export const getProduct = async (id: string): Promise<Product> => {
  const ref = doc(db, "products", id);
  const snapshot = await getDoc(ref);
  const data = snapshot.data();

  if (!data) {
    throw new Error("Producto no encontrado");
  }

  return { ...data, id: snapshot.id } as Product;
};

export const getProducts = async (params: {
  lastDoc: QueryDocumentSnapshot | null;
  itemsPerPage?: number;
  categoryId?: string;
}) => {
  const ref = collection(db, "products");

  const constraints: any[] = [
    orderBy("title", "asc"),
    limit(params.itemsPerPage || 5),
  ];

  if (params.categoryId) {
    constraints.push(where("categories", "array-contains", params.categoryId));
  }

  if (params.lastDoc) {
    constraints.push(startAfter(params.lastDoc));
  }

  const q = query(ref, ...constraints);

  const snapshots = await getDocs(q);
  const products = snapshots.docs.map((snap) => ({
    ...snap.data(),
    id: snap.id,
  })) as Product[];

  const lastSnapshot = snapshots.docs[snapshots.docs.length - 1];

  return { products, lastDoc: lastSnapshot };
};

export const updateProduct = async (
  fields: Partial<Omit<Product, "id">>,
  id: string,
) => {
  const ref = doc(db, "products", id);
  await updateDoc(ref, fields);

  return id;
};
