export interface CartItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  color: string;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  total: number;
  itemCount: number;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
}

export interface CartProviderProps {
  children: React.ReactNode;
}
