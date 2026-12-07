import { useUser } from '@clerk/expo';
import { useMutation } from 'convex/react';
import { Effect } from 'effect';
import { api } from '@/convex/_generated/api';
import { toAppError } from '@/features/core/error';
import type { UserHookRepository } from '@/features/user/domain/repositories/UserHookRepository';

export const useUserRepository = (): UserHookRepository => {
  const { user } = useUser();
  const decrementUserTokens = useMutation(api.users.decrementUserTokens);

  return {
    getUser: () =>
      user
        ? {
            id: user.id,
            username: user.username,
            email: user.primaryEmailAddress?.emailAddress,
            profileImageUrl: user.imageUrl,
          }
        : undefined,

    decrementTokens: amount => {
      const clerkId = user?.id;
      if (!clerkId) return Effect.void;
      return Effect.tryPromise({
        try: () => decrementUserTokens({ clerkId, amount }),
        catch: cause => toAppError(cause),
      });
    },
  };
};
