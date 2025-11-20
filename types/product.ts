export type Product = {
  id: number;
  title: string;
  price: string;
  image: string;
  category?: string;
  rating: {
    rate: string;
    count: string;
  };
  description: string;
};
