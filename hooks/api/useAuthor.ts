import {ApiClass} from "@proton/api";
import {useQuery} from "@tanstack/react-query";

export function useAuthor(author?: string) {
  const api = new ApiClass("proton-test");
  return useQuery({
    enabled: !!author,
    queryKey: ["profile", author],
    queryFn: () => api.getProtonAvatar(author ?? "").then(res => res ?? null),
  });
}
