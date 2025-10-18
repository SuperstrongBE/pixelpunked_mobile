import {fetchConfig} from "@/services/rpc/fetchConfig";
import {useQuery} from "@tanstack/react-query";

export function useConfig() {
  return useQuery({
    queryKey: ["config"],
    queryFn: () => fetchConfig(),
  });
}
