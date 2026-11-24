import type { Category } from "./types";

export function flattenCategories(list: Category[]): Category[] {
  return list.flatMap((c) => [c, ...flattenCategories(c.children ?? [])]);
}
