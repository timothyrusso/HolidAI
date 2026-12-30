import { useUser } from '@clerk/expo';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

/** The signed-in user's token balance: `undefined` while it loads, so a loading balance is never read as zero. */
export const useGetUserTokens = () => {
  const { user } = useUser();
  const userTokens = useQuery(api.users.getUserTokens, user?.id ? { clerkId: user.id } : 'skip');

  return { userTokens };
};
