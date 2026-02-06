export type Pack = {
  from: string;
  to: string;
  price: string;
};

export type AvailableColors = {
  name: string;
  code: string;
};

export type Product = {
  title: string;
  titleLower: string;
  desc?: string;
  id: string;
  price: number;
  categories: string[];
  images?: string[];
};
