import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { createActor } from "../backend";
import type { UserProfile } from "../types";

export function useAuth() {
  const {
    login: iiLogin,
    clear,
    loginStatus,
    identity,
  } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const isLoggedIn = loginStatus === "success" && identity != null;

  const principal = identity ? identity.getPrincipal().toText() : null;

  const { data: profile, isLoading: profileLoading } =
    useQuery<UserProfile | null>({
      queryKey: ["myProfile", principal],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getMyProfile();
      },
      enabled: isLoggedIn && !!actor && !isFetching,
      staleTime: 1000 * 60 * 5,
    });

  const login = useCallback(async () => {
    await iiLogin();
  }, [iiLogin]);

  const logout = useCallback(() => {
    clear();
    queryClient.removeQueries({ queryKey: ["myProfile"] });
  }, [clear, queryClient]);

  return {
    isLoggedIn,
    principal,
    profile: profile ?? null,
    isLoading: loginStatus === "idle" || profileLoading,
    login,
    logout,
  };
}
