import { collection, getDocs, query } from "firebase/firestore";
import { FirebaseError } from "firebase/app";

import db from "@/libs/firebase/db";
import type { Category } from "@/schemas/category.schema";

export const getCategories = async () => {
  try {
    const categoriesRef = collection(db, "categories");
    const q = query(categoriesRef);

    const categoriesSnapshot = await getDocs(q);

    return categoriesSnapshot.docs.map((doc) => {
      return {
        uid: doc.id,
        ...doc.data(),
      } as Category;
    }) as Category[];
  } catch (error) {
    if (error instanceof FirebaseError) {
      throw new Error(error.message, { cause: error });
    }

    throw new Error("An error occurred while fetching categories.", {
      cause: error,
    });
  }
};
