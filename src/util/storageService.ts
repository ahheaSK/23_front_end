
const storageService = {
  // Save data
  set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  },

  // Get data
  get<T>(key: string): T | null {
    const value = localStorage.getItem(key);

    if (value === null) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return value as T;
    }
  },

  // Remove data by key
  remove(key: string): void {
    localStorage.removeItem(key);
  },

  // Clear all local storage
  clear(): void {
    localStorage.clear();
  },

  // Check if key exists
  has(key: string): boolean {
    return localStorage.getItem(key) !== null;
  },
};

export default storageService;
