import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import Header from "./Header";

// Mock de react-router-dom
const navigateMock = vi.fn();
vi.mock("react-router-dom", () => ({
  useNavigate: () => navigateMock,
}));

// Mock de useCart
vi.mock("../../contexts/CartContext", () => ({
  useCart: () => ({
    state: {
      items: [
        { id: 1, quantity: 2 },
        { id: 2, quantity: 1 },
      ],
    },
  }),
}));

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("muestra el título recibido en props", () => {
    render(<Header title="Mi Tienda" />);
    expect(screen.getByTestId("title")).toHaveTextContent("Mi Tienda");
  });

  it("muestra el contador de carrito correcto", () => {
    render(<Header title="Test Store" />);
    expect(screen.getByTestId("cart-button")).toHaveTextContent("3");
  });

  it("navega a /home al hacer click en el logo", async () => {
    const user = userEvent.setup();
    render(<Header title="Test Store" />);
    await user.click(screen.getByTestId("logo"));
    expect(navigateMock).toHaveBeenCalledWith("/home");
  });

  it("navega a /resumen al hacer click en el botón de carrito", async () => {
    const user = userEvent.setup();
    render(<Header title="Test Store" />);
    await user.click(screen.getByTestId("cart-button"));
    expect(navigateMock).toHaveBeenCalledWith("/resumen");
  });

  it("hace logout correctamente", async () => {
    const user = userEvent.setup();
    localStorage.setItem("user", "fakeUser");
    render(<Header title="Test Store" />);
    await user.click(screen.getByTestId("logout-button"));
    expect(localStorage.getItem("user")).toBeNull();
    expect(navigateMock).toHaveBeenCalledWith("/");
  });
});
