import { useQuery } from "@tanstack/react-query";
import type { Car } from "../backend.d";
import { useActor } from "./useActor";

export function useGetCars() {
  const { actor, isFetching } = useActor();
  return useQuery<Car[]>({
    queryKey: ["cars"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCars();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCarsByEra(era: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Car[]>({
    queryKey: ["cars", "era", era],
    queryFn: async () => {
      if (!actor) return [];
      if (era === "All") return actor.getCars();
      return actor.getCarsByEra(era);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCarById(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Car | null>({
    queryKey: ["car", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getCarById(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}
