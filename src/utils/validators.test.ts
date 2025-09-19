// src/utils/validators.test.ts
import { describe, it, expect } from "vitest";
import { isValidEmail } from "./validators";

describe("validators", () => {
  it("valida emails correctamente", () => {
    expect(isValidEmail("a@b.com")).toBe(true);
    expect(isValidEmail("invalid-email")).toBe(false);
    expect(isValidEmail("a@b")).toBe(false);
  });
});
