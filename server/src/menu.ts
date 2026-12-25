export type Category = "Pasta" | "Pizza" | "Desserts" | "Drinks";

export type MenuItem = {
  name: string;
  description: string;
  price: number;
  category: Category;
};

export const categories: Category[] = ["Pasta", "Pizza", "Desserts", "Drinks"];

export const menu: MenuItem[] = [
  {
    name: "Spaghetti alla Carbonara",
    description: "Guanciale, egg yolk, pecorino and black pepper",
    price: 58,
    category: "Pasta",
  },
  {
    name: "Tagliatelle al Ragù",
    description: "Beef sauce simmered over low heat",
    price: 62,
    category: "Pasta",
  },
  {
    name: "Gnocchi al Pesto",
    description: "Basil, pine nuts and parmesan",
    price: 54,
    category: "Pasta",
  },
  {
    name: "Margherita",
    description: "Tomato, mozzarella and basil",
    price: 52,
    category: "Pizza",
  },
  {
    name: "Diavola",
    description: "Spicy salami and mozzarella",
    price: 60,
    category: "Pizza",
  },
  {
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, parmesan and fontina",
    price: 64,
    category: "Pizza",
  },
  {
    name: "Tiramisù",
    description: "Coffee, mascarpone and cocoa",
    price: 32,
    category: "Desserts",
  },
  {
    name: "Panna Cotta",
    description: "With red berry sauce",
    price: 28,
    category: "Desserts",
  },
  {
    name: "Cannoli",
    description: "Filled with ricotta and pistachio",
    price: 26,
    category: "Desserts",
  },
  {
    name: "Espresso",
    description: "Short and full-bodied",
    price: 9,
    category: "Drinks",
  },
  {
    name: "Limonata",
    description: "Sicilian lemon, squeezed to order",
    price: 16,
    category: "Drinks",
  },
  {
    name: "House wine",
    description: "Red or white, 150 ml glass",
    price: 29,
    category: "Drinks",
  },
];
