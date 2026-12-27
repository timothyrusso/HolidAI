import { renderHook } from '@testing-library/react-native';
import { useState } from 'react';

const useCities = () => {
  const [city] = useState('Kyoto');
  return [city];
};

describe('React Compiler in the tests', () => {
  it('memoises a value the source builds on every render', async () => {
    const { result, rerender } = await renderHook(useCities);
    const firstCities = result.current;

    await rerender(undefined);

    expect(result.current).toBe(firstCities);
  });
});
