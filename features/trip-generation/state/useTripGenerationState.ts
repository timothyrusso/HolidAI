import {
  type TripGenerationActions,
  useTripGenerationStore,
} from '@/features/trip-generation/state/tripGenerationStore';

/**
 * The wizard's selector hooks (`tripSelectors.budgetInfo()`) and its setters. The setters are read
 * once, without subscribing: they never change.
 */
export const useTripGenerationState = () => {
  const tripActions: TripGenerationActions = useTripGenerationStore.getState();

  return {
    tripActions,
    tripSelectors: useTripGenerationStore.use,
  };
};
