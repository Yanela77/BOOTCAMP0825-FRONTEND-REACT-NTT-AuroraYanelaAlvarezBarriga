import { it, expect, vi } from "vitest";

vi.mock("react-dom/client", async (importOriginal) => {
  const actual: any = await importOriginal();
  return {
    ...actual,
    createRoot: () => ({
      render: () => null,
    }),
  };
});

it("ejecuta main.tsx sin fallar", async () => {
  const root = document.createElement("div");
  root.id = "root";
  document.body.appendChild(root);

  const mod = await import("./main"); 
  expect(mod).toBeTruthy();
});
