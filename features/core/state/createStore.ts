import { create, type StateCreator, type StoreApi, type UseBoundStore } from 'zustand';

const resets = new Set<() => void>();

/**
 * A zustand store that registers for {@link resetAllStores}. Create each store once, at module
 * level, and read it through `createSelectors`.
 *
 * The reset target is the state the initializer returned, kept by reference: an action replaces a
 * nested object (`set({ locationInfo: next })`), it never changes one in place.
 */
export function createStore<T extends object>(initializer: StateCreator<T>): UseBoundStore<StoreApi<T>> {
  const store = create<T>()(initializer);
  resets.add(() => store.setState(store.getInitialState(), true));
  return store;
}

/** Puts every store back to its initial state, on sign-out and between tests. */
export function resetAllStores(): void {
  for (const reset of resets) reset();
}
