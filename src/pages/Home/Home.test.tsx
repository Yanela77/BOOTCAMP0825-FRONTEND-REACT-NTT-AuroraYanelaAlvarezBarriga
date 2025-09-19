import { it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { act } from "react";
import Home from "./Home";

vi.mock("../../contexts/CartContext", () => ({
  useCart: () => ({ dispatch: vi.fn(), state: { items: [] } }),
}));

beforeEach(() => {
  global.fetch = vi
    .fn()
    .mockImplementationOnce(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            products: [
              {
                id: 1,
                title: "Producto Test",
                description: "Desc",
                price: 10,
                stock: 5,
                category: "test",
                thumbnail: "test.jpg",
              },
            ],
          }),
      } as any)
    )
    .mockImplementationOnce(() =>
      Promise.resolve({
        json: () => Promise.resolve(["test", "otros"]),
      } as any)
    ) as any;
});

it("importa y renderiza Home (smoke)", async () => {
  let container!: HTMLElement;

  await act(async () => {
    const renderResult = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    container = renderResult.container;
  });

  expect(screen.getByText("Tienda NTT")).toBeInTheDocument();
  expect(screen.getByText("Todos")).toBeInTheDocument();
  expect(screen.getByText("Producto Test")).toBeInTheDocument();

  expect(container).toBeTruthy();
});
