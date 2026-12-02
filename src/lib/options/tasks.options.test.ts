import { beforeEach, describe, expect, mock, test } from "bun:test";

const fetcher = mock();

mock.module("@/generated/graphql", () => ({
  useTasksQuery: {
    fetcher: (variables: unknown) => () => fetcher(variables),
    getKey: (variables: unknown) => ["Tasks", variables],
  },
}));

const { fetchAllTasks } = await import("./tasks.options");

describe("fetchAllTasks", () => {
  beforeEach(() => fetcher.mockReset());

  test("reads every page of a project's tasks", async () => {
    fetcher
      .mockResolvedValueOnce({
        tasks: {
          nodes: Array.from({ length: 100 }, (_, i) => ({ rowId: `t${i}` })),
          pageInfo: { hasNextPage: true, endCursor: "c1" },
        },
      })
      .mockResolvedValueOnce({
        tasks: {
          nodes: [{ rowId: "t100" }],
          pageInfo: { hasNextPage: false, endCursor: "c2" },
        },
      });

    const result = await fetchAllTasks({ projectId: "p1" });

    expect(result.tasks?.nodes).toHaveLength(101);
    expect(fetcher).toHaveBeenNthCalledWith(1, {
      projectId: "p1",
      after: undefined,
    });
    expect(fetcher).toHaveBeenNthCalledWith(2, {
      projectId: "p1",
      after: "c1",
    });
  });
});
