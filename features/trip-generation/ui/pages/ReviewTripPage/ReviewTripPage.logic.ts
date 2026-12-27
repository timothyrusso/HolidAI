import { translateDate } from '@/features/core/dates';
import { navigationService } from '@/features/core/navigation';
import { useLocale } from '@/features/core/translations';
import { tripSelectors } from '@/features/trip-generation/state/tripGenerationStore';

export type TripRecap = {
  title: string;
  value: string;
  icon: string;
};

const animation = require('@/features/core/design-system/assets/lottie/photo_animation.json');

export const useReviewTripPageLogic = () => {
  const { locale } = useLocale();

  const datesInfo = tripSelectors.useDatesInfo();
  const locationInfo = tripSelectors.useLocationInfo();
  const travelersNumber = tripSelectors.useTravelersNumber();
  const travelerType = tripSelectors.useTravelerType();
  const budgetInfo = tripSelectors.useBudgetInfo();

  const getTripDates = () => {
    const { startDate, endDate } = datesInfo;
    return startDate && `${translateDate(locale, startDate)}${endDate ? ` - ${translateDate(locale, endDate)}` : ''}`;
  };

  const handleButtonPress = () => {
    navigationService.toGenerateTrip();
  };

  return {
    state: {
      travelers: {
        travelersNumber,
        travelersType: travelerType,
      },
      budget: budgetInfo,
      animation,
    },
    derived: {
      destination: locationInfo.name.split(',')[0],
      dates: getTripDates() ?? '',
    },
    effects: {
      handleButtonPress,
    },
  };
};
