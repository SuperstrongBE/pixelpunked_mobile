import {useQuery} from "@tanstack/react-query";

export function useTemplate(collectionName: string, templateId: string) {
  return useQuery({
    enabled: !!collectionName && !!templateId,
    queryKey: ["templates", collectionName, templateId],
    queryFn: () =>
      fetch(
        `https://aa-xprnetwork-test.saltant.io/atomicassets/v1/templates/${collectionName}/${templateId}`
      ).then(res => res.json()),
    select: data => data.data,
  });
}
