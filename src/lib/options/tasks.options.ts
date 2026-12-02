import { queryOptions } from "@tanstack/react-query";

import { useTasksQuery } from "@/generated/graphql";

import type { TasksQuery, TasksQueryVariables } from "@/generated/graphql";

/**
 * Read every task matching the variables a page at a time. runa-api serves at
 * most 100 rows per request, and a board shows a project's whole task set
 */
export const fetchAllTasks = async (
  variables: TasksQueryVariables,
): Promise<TasksQuery> => {
  let result: TasksQuery | undefined;
  let after: string | null | undefined;
  const nodes: NonNullable<TasksQuery["tasks"]>["nodes"] = [];

  do {
    const page = await useTasksQuery.fetcher({ ...variables, after })();

    result = page;
    nodes.push(...(page.tasks?.nodes ?? []));
    after = page.tasks?.pageInfo.hasNextPage
      ? page.tasks.pageInfo.endCursor
      : null;
  } while (after);

  return result.tasks
    ? { ...result, tasks: { ...result.tasks, nodes } }
    : result;
};

const tasksOptions = (variables: TasksQueryVariables) =>
  queryOptions({
    queryKey: useTasksQuery.getKey(variables),
    queryFn: () => fetchAllTasks(variables),
  });

export default tasksOptions;
