import { createSelectors, createStore } from '@/features/core/state';
import type { DatesInfo } from '@/features/trip-generation/domain/entities/DatesInfo';
import type { LocationInfo } from '@/features/trip-generation/domain/entities/LocationInfo';

export type TripGenerationState = {
  locationInfo: LocationInfo;
  travelerType: string;
  travelersNumber: number;
  datesInfo: DatesInfo;
  budgetInfo: string;
};

export type TripGenerationActions = {
  setLocationInfo: (locationInfo: LocationInfo) => void;
  setTravelerType: (travelerType: string) => void;
  setTravelersNumber: (travelersNumber: number) => void;
  setDatesInfo: (datesInfo: DatesInfo) => void;
  setBudgetInfo: (budgetInfo: string) => void;
  resetTripGenerationState: () => void;
};

const initialState: TripGenerationState = {
  locationInfo: {
    name: '',
    coordinates: undefined,
    photoRef: '',
    url: '',
  },
  travelerType: '',
  travelersNumber: 1,
  datesInfo: {
    startDate: null,
    endDate: null,
    totalNoOfDays: 0,
  },
  budgetInfo: '',
};

/** The answers of the create-trip wizard, kept while the user moves between its steps. */
export const useTripGenerationStore = createStore<TripGenerationState & TripGenerationActions>(set => ({
  ...initialState,
  setLocationInfo: locationInfo => set({ locationInfo }),
  setTravelerType: travelerType => set({ travelerType }),
  setTravelersNumber: travelersNumber => set({ travelersNumber }),
  setDatesInfo: datesInfo => set({ datesInfo }),
  setBudgetInfo: budgetInfo => set({ budgetInfo }),
  resetTripGenerationState: () => set(initialState),
}));

/** A hook per answer of the wizard: `tripSelectors.useBudgetInfo()`. */
export const tripSelectors = createSelectors(useTripGenerationStore);
