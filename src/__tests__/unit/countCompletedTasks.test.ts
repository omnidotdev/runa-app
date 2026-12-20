import { describe, expect, it } from "bun:test";

import countCompletedTasks from "@/lib/util/countCompletedTasks";

const group = (columnId: string, count: number) => ({
  keys: [columnId],
  distinctCount: { rowId: String(count) },
});

describe("countCompletedTasks", () => {
  it("sums the project's tasks in its done columns", () => {
    expect(
      countCompletedTasks({
        doneColumns: { nodes: [{ rowId: "done" }] },
        tasksByColumn: {
          groupedAggregates: [group("todo", 4), group("done", 3)],
        },
      }),
    ).toBe(3);
  });

  it("ignores a column that is not one of the project's done columns", () => {
    // a task pointing at another project's done column is grouped under that
    // column's id, which this project does not list
    expect(
      countCompletedTasks({
        doneColumns: { nodes: [{ rowId: "done" }] },
        tasksByColumn: { groupedAggregates: [group("elsewhere-done", 2)] },
      }),
    ).toBe(0);
  });

  it("adds up every done column", () => {
    expect(
      countCompletedTasks({
        doneColumns: { nodes: [{ rowId: "done" }, { rowId: "shipped" }] },
        tasksByColumn: {
          groupedAggregates: [group("done", 1), group("shipped", 5)],
        },
      }),
    ).toBe(6);
  });

  it("is zero without done columns or tasks", () => {
    expect(countCompletedTasks({})).toBe(0);
    expect(
      countCompletedTasks({
        doneColumns: { nodes: [] },
        tasksByColumn: { groupedAggregates: [group("done", 1)] },
      }),
    ).toBe(0);
  });
});
