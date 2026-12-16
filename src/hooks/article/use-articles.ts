import { useQuery } from "@tanstack/react-query";

import { getArticles } from "@/services/articles.service";

export const useArticles = () =>
  useQuery({
    queryKey: ["articles"],
    queryFn: getArticles,
    staleTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
