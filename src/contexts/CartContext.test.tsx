import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { cartReducer, CartProvider, useCart, CartItem } from "./CartContext";
import { ReactNode } from "react";


// alert
beforeEach(() => {
  vi.spyOn(window, "alert").mockImplementation(() => {});
});

describe("cartReducer", () => {
  const product: Omit<CartItem, "quantity"> = {
    id: 1,
    title: "Producto",
    price: 100,
    stock: 2,
    thumbnail: "img.jpg",
  };

  it("debería agregar un ítem al carrito", () => {
    const state = cartReducer({ items: [] }, { type: "ADD", product });
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("debería aumentar la cantidad si el ítem ya existe y stock disponible", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      { type: "ADD", product }
    );
    expect(state.items[0].quantity).toBe(2);
  });

  it("debería llamar alert si se excede stock al agregar", () => {
    const initialState = { items: [{ ...product, quantity: 2 }] };
    const state = cartReducer(initialState, { type: "ADD", product });
    expect(state.items[0].quantity).toBe(2); 
    expect(window.alert).toHaveBeenCalledWith("No hay más stock disponible");
  });

  it("debería eliminar un ítem", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      { type: "REMOVE", id: 1 }
    );
    expect(state.items).toHaveLength(0);
  });

  it("debería aumentar la cantidad con INCREASE y respetar stock", () => {
    const state1 = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      { type: "INCREASE", id: 1 }
    );
    expect(state1.items[0].quantity).toBe(2);

    const state2 = cartReducer(state1, { type: "INCREASE", id: 1 });
    expect(state2.items[0].quantity).toBe(2); 
  });

  it("debería disminuir la cantidad con DECREASE y no bajar de 1", () => {
    const state1 = cartReducer(
      { items: [{ ...product, quantity: 2 }] },
      { type: "DECREASE", id: 1 }
    );
    expect(state1.items[0].quantity).toBe(1);

    const state2 = cartReducer(state1, { type: "DECREASE", id: 1 });
    expect(state2.items[0].quantity).toBe(1); 
  });

  it("debería limpiar el carrito", () => {
    const state = cartReducer(
      { items: [{ ...product, quantity: 1 }] },
      { type: "CLEAR" }
    );
    expect(state.items).toHaveLength(0);
  });

  it("debería retornar el estado sin cambios para una acción desconocida (cubre default)", () => {
    const initialState = { items: [] };
    const unknownAction = { type: "UNKNOWN" } as any;
    const state = cartReducer(initialState, unknownAction);
    expect(state).toEqual(initialState);
  });
});


describe("CartProvider & useCart hook", () => {
  const wrapper = ({ children }: { children: ReactNode }) => <CartProvider>{children}</CartProvider>;
  const product: Omit<CartItem, "quantity"> = {
    id: 1,
    title: "Producto",
    price: 100,
    stock: 2,
    thumbnail: "img.jpg",
  };

  it("debería permitir todas las acciones usando useCart y mock alert", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    
    act(() => result.current.dispatch({ type: "ADD", product }));
    expect(result.current.state.items[0].quantity).toBe(1);

    act(() => result.current.dispatch({ type: "ADD", product }));
    expect(result.current.state.items[0].quantity).toBe(2);

    act(() => result.current.dispatch({ type: "ADD", product }));
    expect(window.alert).toHaveBeenCalledWith("No hay más stock disponible");

    act(() => result.current.dispatch({ type: "INCREASE", id: 1 }));
    expect(result.current.state.items[0].quantity).toBe(2);

    act(() => result.current.dispatch({ type: "DECREASE", id: 1 }));
    expect(result.current.state.items[0].quantity).toBe(1);

    act(() => result.current.dispatch({ type: "REMOVE", id: 1 }));
    expect(result.current.state.items).toHaveLength(0);

    act(() => result.current.dispatch({ type: "CLEAR" }));
    expect(result.current.state.items).toHaveLength(0);
  });
});
