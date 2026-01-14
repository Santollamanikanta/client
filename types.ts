
export interface ProductVariant {
  size: string;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  teluguName: string;
  description: string;
  imageUrl: string;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: number;
  name: string;
  teluguName: string;
  variant: ProductVariant;
  quantity: number;
}
