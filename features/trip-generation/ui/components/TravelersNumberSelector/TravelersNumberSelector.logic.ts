import { tripSelectors } from '@/features/trip-generation/state/tripGenerationStore';
import { useTripGenerationState } from '@/features/trip-generation/state/useTripGenerationState';

const TRAVELERS_NUMBER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const useTravelersNumberSelectorLogic = () => {
  const { tripActions } = useTripGenerationState();
  const travelersNumber = tripSelectors.useTravelersNumber();

  const options = TRAVELERS_NUMBER_OPTIONS.map(value => ({
    value,
    onPress: () => tripActions.setTravelersNumber(value),
  }));

  return {
    state: {
      travelersNumber,
    },
    derived: {
      options,
    },
  };
};
