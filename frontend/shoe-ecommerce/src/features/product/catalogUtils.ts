import type { ApiCategory } from "./types";

export function buildCategoryTree(
  categories: ApiCategory[],
): ApiCategory[] {
  const nodes = categories.map<ApiCategory>((category) => ({
    ...category,
    children: [],
  }));

  const nodesById = new Map(
    nodes.map((category) => [category.id, category]),
  );
  const roots: ApiCategory[] = [];

  for (const category of nodes) {
    if (category.parentId === null) {
      roots.push(category);
      continue;
    }

    const parent = nodesById.get(category.parentId);

    if (parent) {
      parent.children?.push(category);
    } else {
      roots.push(category);
    }
  }

  return roots;
}
