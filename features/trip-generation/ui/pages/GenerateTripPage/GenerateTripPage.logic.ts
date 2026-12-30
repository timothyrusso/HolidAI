import { useEffect, useRef, useState } from 'react';
import { navigationService } from '@/features/core/navigation';
import { useToast } from '@/features/core/toast';
import { useLocale } from '@/features/core/translations';
import { useGenerateTrip } from '@/features/trip-generation/facades/useGenerateTrip';
import { useSaveTrip } from '@/features/trip-generation/facades/useSaveTrip';
import { tripSelectors } from '@/features/trip-generation/state/tripGenerationStore';
import { TokensExhausted, useDecrementTokens, useGetUserTokens } from '@/features/user';

export const useGenerateTripPageLogic = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const hasStarted = useRef(false);

  const { locale } = useLocale();
  // NOTE: accepted exception to the "toast in facades" rule.
  const { showErrorToast } = useToast();
  const { generate } = useGenerateTrip();
  const { save } = useSaveTrip();
  const { decrementTokens } = useDecrementTokens();
  const { userTokens } = useGetUserTokens();

  const datesInfo = tripSelectors.useDatesInfo();
  const locationInfo = tripSelectors.useLocationInfo();
  const travelersNumber = tripSelectors.useTravelersNumber();
  const travelerType = tripSelectors.useTravelerType();
  const budgetInfo = tripSelectors.useBudgetInfo();

  const leave = () => {
    navigationService.toHome();
    setIsLoading(false);
  };

  const showTrip = (id: string) => {
    decrementTokens(datesInfo.totalNoOfDays);
    setIsLoading(false);
    navigationService.toTripDetails({ id, fromGenerate: true });
  };

  const generateTrip = () => {
    if (userTokens === 0) {
      showErrorToast(new TokensExhausted());
      navigationService.toHome();
      return;
    }

    generate(
      {
        location: locationInfo.name,
        totalNoOfDays: datesInfo.totalNoOfDays,
        travelersNumber,
        travelerType,
        budgetInfo,
        startDate: datesInfo.startDate as Date,
        endDate: datesInfo.endDate as Date,
        locale,
      },
      { onSuccess: trip => save(trip, { onSuccess: showTrip, onError: leave }), onError: leave },
    );
  };

  // NOTE: runs once, when the balance first arrives. The balance changes again while the page is
  // mounted (the trip spends it), and that must not start a second trip.
  useEffect(() => {
    if (userTokens === undefined || hasStarted.current) return;
    hasStarted.current = true;
    generateTrip();
  }, [userTokens]);

  return { state: { isLoading } };
};
