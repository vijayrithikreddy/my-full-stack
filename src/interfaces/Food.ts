export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  type: "veg" | "nonveg";
  image_url: string;
}