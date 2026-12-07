import { resetAllStores } from '@/features/core/state';
import { useTripGenerationStore } from '@/features/trip-generation/state/tripGenerationStore';

const KYOTO = { name: 'Kyoto, Japan', coordinates: { lat: 35.0116, lng: 135.7681 }, photoRef: 'ref', url: 'url' };
const MAY = { startDate: new Date('2026-05-12'), endDate: new Date('2026-05-15'), totalNoOfDays: 4 };

const wizard = () => useTripGenerationStore.getState();

afterEach(resetAllStores);

describe('tripGenerationStore', () => {
  it('starts with an empty wizard for one traveler', () => {
    expect(wizard()).toMatchObject({ travelerType: '', travelersNumber: 1, budgetInfo: '' });
  });

  it('keeps each answer of the wizard', () => {
    wizard().setLocationInfo(KYOTO);
    wizard().setTravelerType('Couple');
    wizard().setTravelersNumber(2);
    wizard().setDatesInfo(MAY);
    wizard().setBudgetInfo('Moderate');

    expect(wizard()).toMatchObject({
      locationInfo: KYOTO,
      travelerType: 'Couple',
      travelersNumber: 2,
      datesInfo: MAY,
      budgetInfo: 'Moderate',
    });
  });

  it('clears every answer on reset', () => {
    wizard().setBudgetInfo('Moderate');
    wizard().setTravelersNumber(3);

    wizard().resetTripGenerationState();

    expect(wizard()).toMatchObject({ travelersNumber: 1, budgetInfo: '' });
  });

  it('goes back to an empty wizard, setters included, when every store is reset', () => {
    wizard().setBudgetInfo('Moderate');

    resetAllStores();

    expect(wizard().budgetInfo).toBe('');
    wizard().setBudgetInfo('Luxury');
    expect(wizard().budgetInfo).toBe('Luxury');
  });
});
