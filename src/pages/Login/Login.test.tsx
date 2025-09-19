import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Login from "./Login";

// Mock de navigate para evitar navegación real
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("Login Page", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("muestra error si los campos están vacíos", async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Ingresar"));

    expect(await screen.findByText("No puede haber campos vacíos")).toBeTruthy();
  });

  it("abre modal de 'Olvidé Contraseña'", async () => {
    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText("Olvidé Contraseña"));

    expect(await screen.findByText("Recuperar Contraseña")).toBeTruthy();
  });

  it("muestra modal de credenciales incorrectas", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ message: "Invalid credentials" }),
    } as Response);

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Usuario"), {
      target: { value: "wrongUser" },
    });
    fireEvent.change(screen.getByPlaceholderText("Contraseña"), {
      target: { value: "wrongPass" },
    });

    fireEvent.click(screen.getByText("Ingresar"));

    expect(await screen.findByText("Credenciales incorrectas")).toBeTruthy();
  });

  it("hace login exitoso y guarda en localStorage", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, username: "correctUser" }),
    } as Response);

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText("Usuario"), {
      target: { value: "correctUser" },
    });
    fireEvent.change(screen.getByPlaceholderText("Contraseña"), {
      target: { value: "correctPass" },
    });

    fireEvent.click(screen.getByText("Ingresar"));

    await waitFor(() =>
      expect(localStorage.getItem("user")).toContain("correctUser")
    );
  });
});
