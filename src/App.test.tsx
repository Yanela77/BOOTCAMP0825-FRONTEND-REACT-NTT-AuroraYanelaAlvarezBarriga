// src/App.test.tsx
import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";

// Mockeo rápido de las páginas para que App no intente cargar lógica compleja.
// Ajusta las rutas si App importa las páginas desde otro path.
vi.mock("./pages/Home/Home", () => ({ default: () => <div>HomeMock</div> }));
vi.mock("./pages/Login/Login", () => ({ default: () => <div>LoginMock</div> }));
vi.mock("./pages/Resumen/Resumen", () => ({ default: () => <div>ResumenMock</div> }));

import App from "./App";

it("renderiza App sin errores (smoke)", () => {
  const { container } = render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(container).toBeTruthy();
});
