export type ProductCategory = "mice" | "keyboards" | "printers" | "usbs";

export type ProductFeature = {
  title: string;
  description: string;
};

export type ProductSpec = {
  title: string;
  description: string;
  image: string;
  imageFirst: boolean;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  image: string;
  video: string;
  hero: {
    image: string;
    title: string;
    accent: string;
    description: string;
  };
  features: ProductFeature[];
  specs: ProductSpec[];
  why: {
    title: string;
    description: string;
    image: string;
  };
};
