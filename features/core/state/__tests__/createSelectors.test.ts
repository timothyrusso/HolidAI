import { act, renderHook } from '@testing-library/react-native';
import { useState } from 'react';
import { createSelectors } from '@/features/core/state/createSelectors';
import { createStore } from '@/features/core/state/createStore';

type Draft = { city: string; nights: number };

const useDraftStore = createStore<Draft>(() => ({ city: 'Kyoto', nights: 3 }));
const draftSelectors = createSelectors(useDraftStore);

const useCity = () => draftSelectors.useCity();

const useSummary = () => {
  const [separator] = useState(', ');
  const city = draftSelectors.useCity();
  const nights = draftSelectors.useNights();
  return `${city}${separator}${nights}`;
};

afterEach(() => {
  useDraftStore.setState({ city: 'Kyoto', nights: 3 });
});

describe('createSelectors', () => {
  it('names each selector after its key, as a hook', () => {
    expect(Object.keys(draftSelectors)).toEqual(['useCity', 'useNights']);
  });

  it('follows every change to the keys a hook reads', async () => {
    const { result } = await renderHook(useSummary);
    const summaries = [result.current];

    await act(async () => useDraftStore.setState({ city: 'Osaka' }));
    summaries.push(result.current);
    await act(async () => useDraftStore.setState({ nights: 5 }));
    summaries.push(result.current);

    expect(summaries).toEqual(['Kyoto, 3', 'Osaka, 3', 'Osaka, 5']);
  });

  it('does not render again when another key changes', async () => {
    let renders = 0;
    const { result } = await renderHook(() => {
      renders += 1;
      return useCity();
    });

    await act(async () => useDraftStore.setState({ nights: 5 }));

    expect(result.current).toBe('Kyoto');
    expect(renders).toBe(1);
  });
});
