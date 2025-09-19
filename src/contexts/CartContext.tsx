// src/contexts/CartContext.tsx
import { createContext, useContext, useReducer } from "react";
import type { ReactNode } from "react";

export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  stock: number;
  thumbnail: string;
}

type CartState = {
  items: CartItem[];
};

export type CartAction =
  | { type: "ADD"; product: Omit<CartItem, "quantity"> }
  | { type: "REMOVE"; id: number }
  | { type: "INCREASE"; id: number }
  | { type: "DECREASE"; id: number }
  | { type: "CLEAR" };

// ------------------------
// Reducer exportado
// ------------------------
export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find((i) => i.id === action.product.id);
      if (exists) {
        if (exists.quantity >= exists.stock) {
          alert("No hay más stock disponible");
          return state;
        }
        return {
          items: state.items.map((i) =>
            i.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...action.product, quantity: 1 }] };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.id) };
    case "INCREASE":
      return {
        items: state.items.map((i) =>
          i.id === action.id && i.quantity < i.stock
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      };
    case "DECREASE":
      return {
        items: state.items.map((i) =>
          i.id === action.id && i.quantity > 1
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

// ------------------------
// Context y Provider
// ------------------------
const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
}>({ state: { items: [] }, dispatch: () => null });

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

// ------------------------
// Hook para usar el contexto
// ------------------------
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
};
