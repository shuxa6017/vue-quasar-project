import { defineStore } from 'pinia';

export interface Item {
  id: string;
  title: string;
  description: string;
  createdAt: string; // ISO string for easier serialization & display
}

interface ItemsState {
  items: Item[];
  isLoading: boolean;
}

const STORAGE_KEY = 'app.items';

function loadFromStorage(): Item[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Item[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (e) {
    console.error('Failed to load items from localStorage', e);
    return [];
  }
}

function saveToStorage(items: Item[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save items to localStorage', e);
  }
}

// Centralized CRUD logic. Components should rely on this store
// instead of mutating any item state directly.
export const useItemsStore = defineStore('items', {
  state: (): ItemsState => ({
    items: loadFromStorage(),
    isLoading: false,
  }),

  getters: {
    sortedItems: (state): Item[] =>
      [...state.items].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),

    getById: (state) => {
      return (id: string): Item | undefined =>
        state.items.find((item) => item.id === id);
    },

    totalCount: (state): number => state.items.length,
  },

  actions: {
    // Could be extended to call APIs; currently just manages LocalStorage.
    async fetchItems() {
      this.isLoading = true;
      try {
        this.items = loadFromStorage();
      } finally {
        this.isLoading = false;
      }
    },

    async createItem(payload: { title: string; description: string }): Promise<Item> {
      this.isLoading = true;
      try {
        const now = new Date().toISOString();
        const item: Item = {
          id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
          title: payload.title.trim(),
          description: payload.description.trim(),
          createdAt: now,
        };
        this.items.unshift(item);
        saveToStorage(this.items);
        return item;
      } finally {
        this.isLoading = false;
      }
    },

    async updateItem(
      id: string,
      payload: { title: string; description: string },
    ): Promise<Item | undefined> {
      this.isLoading = true;
      try {
        const idx = this.items.findIndex((i) => i.id === id);
        if (idx === -1) {
          return undefined;
        }
        const updated: Item = {
          ...this.items[idx],
          title: payload.title.trim(),
          description: payload.description.trim(),
        };
        this.items.splice(idx, 1, updated);
        saveToStorage(this.items);
        return updated;
      } finally {
        this.isLoading = false;
      }
    },

    async deleteItem(id: string): Promise<boolean> {
      this.isLoading = true;
      try {
        const before = this.items.length;
        this.items = this.items.filter((i) => i.id !== id);
        const removed = this.items.length !== before;
        if (removed) {
          saveToStorage(this.items);
        }
        return removed;
      } finally {
        this.isLoading = false;
      }
    },
  },
});


