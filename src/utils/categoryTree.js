export function buildCategoryTree(categories) {
  // Garante que recebemos um array
  if (!Array.isArray(categories)) {
    if (categories.categories) {
      categories = categories.categories;
    } else if (categories.data) {
      categories = categories.data;
    } else if (categories.items) {
      categories = categories.items;
    } else {
      throw new Error("Formato de categorias inválido");
    }
  }

  const categoryMap = {};
  const roots = [];
  const orphans = [];

  categories.forEach((category) => {
    categoryMap[category.id] = {
      ...category,
      children: [],
    };
  });

  categories.forEach((category) => {
    const currentCategory = categoryMap[category.id];

    if (category.parentId === null || category.parentId === undefined) {
      roots.push(currentCategory);
    } else {
      const parent = categoryMap[category.parentId];

      if (parent) {
        parent.children.push(currentCategory);
      } else {
        orphans.push(currentCategory);
      }
    }
  });

  if (orphans.length > 0) {
    roots.push({
      id: "orphans",
      name: "Categorias sem pai",
      children: orphans,
      isVirtual: true,
    });
  }

  return roots;
}

export function countDescendants(category) {
  let total = 0;

  category.children.forEach((child) => {
    total += 1;
    total += countDescendants(child);
  });

  return total;
}