import { useQueries } from "@tanstack/react-query";
import { getCategories } from "@/services/categories.service";
import { getThreads } from "@/services/threads.service";

export const useSharedThreadsCategories = () => {
  return useQueries({
    queries: [
      {
        queryKey: ["threads"],
        queryFn: async () => await getThreads(),
      },
      {
        queryKey: ["threads", "categories"],
        queryFn: async () => await getCategories(),
      },
    ],
    combine: (results) => {
      const [threadsResult, categoriesResult] = results;

      return {
        threads: threadsResult.data,
        categories: categoriesResult.data,
        threadsPending: threadsResult.isPending,
        categoriesPending: categoriesResult.isPending,
        threadsError: threadsResult.isError,
        categoriesError: categoriesResult.isError,
        refetchThreads: threadsResult.refetch,
        refetchCategories: categoriesResult.refetch,
      };
    },
  });
};
