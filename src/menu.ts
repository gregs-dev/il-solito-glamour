export type Category = "Pasta" | "Pizza" | "Desserts" | "Drinks";

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  category: Category;
};

export const categories: Category[] = ["Pasta", "Pizza", "Desserts", "Drinks"];
