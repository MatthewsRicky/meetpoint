export type MenuCategory = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  categoryId: string;
  image?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
};

export type MenuData = {
  categories: MenuCategory[];
  items: MenuItem[];
};

export type MenuContextValue = {
  menu: MenuData;
  isHydrated: boolean;
  addItem: (item: MenuItem) => void;
  updateItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  resetMenu: () => void;
};
