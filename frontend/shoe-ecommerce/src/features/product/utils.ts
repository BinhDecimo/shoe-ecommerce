import type { ApiCategory } from "./types";

export function flattenCategories(list: ApiCategory[]): ApiCategory[] {
  return list.flatMap((category) => [
    category,
    ...flattenCategories(category.children ?? []),
  ]);
}
