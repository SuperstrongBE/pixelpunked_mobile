import {fetchAccount} from "@/services/rpc/fetchAccount";
import {useQuery} from "@tanstack/react-query";

export function useAccount(actorName?: string) {
  return useQuery({
    enabled: !!actorName,
    queryKey: ["account", actorName],
    queryFn: () => fetchAccount(actorName),
  });
}
