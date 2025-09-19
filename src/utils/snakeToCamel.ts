// src/utils/snakeToCamel.ts
export const snakeToCamel = (s: string) =>
  s.replace(/_([a-z])/g, (_m, c) => c.toUpperCase());
