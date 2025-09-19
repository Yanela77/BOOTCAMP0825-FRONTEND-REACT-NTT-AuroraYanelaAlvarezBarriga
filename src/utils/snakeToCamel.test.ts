// src/utils/snakeToCamel.test.ts
import { describe, it, expect } from "vitest";
import { snakeToCamel } from "./snakeToCamel";

describe("snakeToCamel util", () => {
  it("convierte snake_case a camelCase", () => {
    expect(snakeToCamel("hello_world")).toBe("helloWorld");
    expect(snakeToCamel("one_two_three")).toBe("oneTwoThree");
  });
});
