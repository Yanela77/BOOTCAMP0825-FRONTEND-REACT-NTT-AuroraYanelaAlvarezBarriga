import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Resumen from "./Resumen";

// 🔹 Mockeamos useCart
const mockDispatch = vi.fn();
const baseCart = {
  items: [
    {
      id: 1,
      title: "Producto Test",
      price: 100,
      stock: 5,
      quantity: 2,
      thumbnail: "test.jpg",
    },
  ],
};

vi.mock("../../contexts/CartContext", () => ({
  useCart: () => ({
    state: mockCart,
    dispatch: mockDispatch,
  }),
}));

// Mock dinámico del carrito
let mockCart: typeof baseCart;

beforeEach(() => {
  mockCart = { ...baseCart };
  mockDispatch.mockClear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Resumen Page", () => {
  it("muestra mensaje de carrito vacío", () => {
    mockCart.items = []; // 🔹 Carrito vacío

    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    expect(screen.getByText("Tu carrito está vacío 🛒")).toBeInTheDocument();
    expect(
      screen.getByText("Selecciona productos para continuar con tu compra")
    ).toBeInTheDocument();
  });

  it("renderiza productos del carrito", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    expect(screen.getByText("Producto Test")).toBeInTheDocument();
    expect(screen.getByText("Precio: $100")).toBeInTheDocument();
    expect(screen.getByText("Stock: 5")).toBeInTheDocument();
  });

  it("ejecuta acciones del carrito (increase, decrease, remove)", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("+"));
    expect(mockDispatch).toHaveBeenCalledWith({ type: "INCREASE", id: 1 });

    fireEvent.click(screen.getByText("-"));
    expect(mockDispatch).toHaveBeenCalledWith({ type: "DECREASE", id: 1 });

    fireEvent.click(screen.getByText("Eliminar"));
    expect(mockDispatch).toHaveBeenCalledWith({ type: "REMOVE", id: 1 });
  });

  it("valida campos obligatorios y muestra errores", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Finalizar compra"));

    expect(screen.getAllByText("Campo obligatorio").length).toBeGreaterThan(0);
  });

  it("valida celular inválido", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    const celularInput = screen.getByPlaceholderText("Celular");
    fireEvent.change(celularInput, { target: { value: "123" } });
    expect(
      screen.getByText("Celular debe tener 9 dígitos")
    ).toBeInTheDocument();
  });

  it("valida email inválido", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    const emailInput = screen.getByPlaceholderText("Correo electrónico");
    fireEvent.change(emailInput, { target: { value: "bademail" } });
    expect(screen.getByText("Correo inválido")).toBeInTheDocument();
  });

  it("completa formulario y finaliza compra mostrando modal", async () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Nombres"), {
      target: { value: "Juan" },
    });
    fireEvent.change(screen.getByPlaceholderText("Apellidos"), {
      target: { value: "Pérez" },
    });
    fireEvent.change(screen.getByPlaceholderText("Distrito"), {
      target: { value: "Lima" },
    });
    fireEvent.change(screen.getByPlaceholderText("Dirección"), {
      target: { value: "Av. Siempre Viva 123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Referencia"), {
      target: { value: "Cerca al parque" },
    });
    fireEvent.change(screen.getByPlaceholderText("Celular"), {
      target: { value: "987654321" },
    });
    fireEvent.change(screen.getByPlaceholderText("Correo electrónico"), {
      target: { value: "juan@test.com" },
    });

    fireEvent.click(screen.getByText("Finalizar compra"));

    await waitFor(() =>
      expect(
        screen.getByText("¡Compra realizada con éxito!")
      ).toBeInTheDocument()
    );

    expect(screen.getByText("Producto Test × 2 = $200")).toBeInTheDocument();
  });

  it("cierra modal y limpia carrito", () => {
    render(
      <MemoryRouter>
        <Resumen />
      </MemoryRouter>
    );

    // Forzar modal activo
    fireEvent.change(screen.getByPlaceholderText("Nombres"), {
      target: { value: "Juan" },
    });
    fireEvent.change(screen.getByPlaceholderText("Apellidos"), {
      target: { value: "Pérez" },
    });
    fireEvent.change(screen.getByPlaceholderText("Distrito"), {
      target: { value: "Lima" },
    });
    fireEvent.change(screen.getByPlaceholderText("Dirección"), {
      target: { value: "Av. Siempre Viva 123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Referencia"), {
      target: { value: "Cerca al parque" },
    });
    fireEvent.change(screen.getByPlaceholderText("Celular"), {
      target: { value: "987654321" },
    });
    fireEvent.change(screen.getByPlaceholderText("Correo electrónico"), {
      target: { value: "juan@test.com" },
    });

    fireEvent.click(screen.getByText("Finalizar compra"));

    waitFor(() => {
      fireEvent.click(screen.getByText("Cerrar"));
      expect(mockDispatch).toHaveBeenCalledWith({ type: "CLEAR" });
    });
  });
});
