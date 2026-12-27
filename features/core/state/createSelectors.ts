import type { StoreApi, UseBoundStore } from 'zustand';

/** One hook per key of the state, `use<Key>()`, each subscribing to that key alone. */
export type Selectors<T> = { readonly [K in keyof T & string as `use${Capitalize<K>}`]: () => T[K] };

const selectorName = (key: string) => `use${key.charAt(0).toUpperCase()}${key.slice(1)}`;

/**
 * Builds a selector hook per state key: `tripSelectors.useBudgetInfo()`. Call it once, at module
 * level, where the store is created, and export the result under a name that is not a hook's.
 *
 * The React Compiler knows a hook only by its name: it may cache a selector named otherwise like a
 * regular call and skip it, with the Zustand hook inside, on a later render whose inputs have not
 * changed. So call a selector on the imported object, at the top level of a hook; the compiler
 * rejects one read from a hook (`useTripStore.useBudgetInfo()`) or from a hook's return value.
 */
export function createSelectors<T extends object>(store: UseBoundStore<StoreApi<T>>): Selectors<T> {
  const selectors: Record<string, () => unknown> = {};
  for (const key of Object.keys(store.getState()) as (keyof T & string)[]) {
    selectors[selectorName(key)] = () => store(state => state[key]);
  }
  return selectors as Selectors<T>;
}
