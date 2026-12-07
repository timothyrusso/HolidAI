import {
  type TripGenerationActions,
  useTripGenerationStore,
} from '@/features/trip-generation/state/tripGenerationStore';

const { setLocationInfo, setTravelerType, setTravelersNumber, setDatesInfo, setBudgetInfo, resetTripGenerationState } =
  useTripGenerationStore.getState();

/** The wizard's setters and nothing else. They never change, so they are read once, at load. */
const tripActions: TripGenerationActions = {
  setLocationInfo,
  setTravelerType,
  setTravelersNumber,
  setDatesInfo,
  setBudgetInfo,
  resetTripGenerationState,
};

/** The wizard's selector hooks (`tripSelectors.budgetInfo()`) and its setters. */
export const useTripGenerationState = () => ({
  tripActions,
  tripSelectors: useTripGenerationStore.use,
});
