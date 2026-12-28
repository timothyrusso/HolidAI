import { normalizeDateToISO } from '@/features/ai';
import { getTodayInLocalTimezone } from '@/features/core/dates';
import { useTripRepository } from '@/features/trips/data/repositories/useTripRepository';
import type { Trip } from '@/features/trips/domain/entities/Trip';

const getStartDate = (trip: Trip): string => normalizeDateToISO(trip.tripAiResp.tripDetails.startDate);

/**
 * The signed-in user's trip that starts soonest, today included, or `undefined` when there is
 * none. Trips saved before the AI's dates were padded can lack the zeros (`2027-1-5`), so start
 * dates are compared in ISO format; the trip itself is returned as saved.
 */
export const useGetUpcomingTrip = () => {
  const { getTrips } = useTripRepository();
  const trips = getTrips();
  const isLoading = trips === undefined;

  const upcomingTrip = (() => {
    const todayStr = getTodayInLocalTimezone().toISOString().split('T')[0];
    return trips
      ?.filter(trip => getStartDate(trip) >= todayStr)
      .sort((a, b) => getStartDate(a).localeCompare(getStartDate(b)))[0];
  })();

  return { upcomingTrip, isLoading };
};
