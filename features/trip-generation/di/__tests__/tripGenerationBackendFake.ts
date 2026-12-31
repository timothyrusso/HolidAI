import { api } from '@/convex/_generated/api';
import { convexFake } from '@/features/core/testing';

/**
 * The Convex records of the QA user that a trip generation reads and writes: `tokens` left, and the
 * trips `created`. Install it inside the test (the Convex fake resets before each one).
 */
export const TripGenerationBackendFake = (tokens: number) => {
  const balance = { tokens, created: 0 };
  convexFake.setQuery(api.users.getUserTokens, () => balance.tokens);
  convexFake.setMutation(api.users.decrementUserTokens, args => {
    balance.tokens -= args.amount;
  });
  convexFake.setMutation(api.trips.createTrip, () => {
    balance.created += 1;
    return 'trip_kyoto';
  });
  return balance;
};

/** The balance has not arrived yet; the function returned makes it arrive at the next render. */
export const whileBalanceLoads = (backend: ReturnType<typeof TripGenerationBackendFake>) => {
  convexFake.setQuery(api.users.getUserTokens, () => undefined);
  return () => convexFake.setQuery(api.users.getUserTokens, () => backend.tokens);
};
