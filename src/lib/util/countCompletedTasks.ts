interface ProjectTaskCounts {
  doneColumns?: { nodes: ({ rowId: string } | null)[] } | null;
  tasksByColumn?: {
    groupedAggregates?:
      | ({
          keys?: (string | null)[] | null;
          distinctCount?: { rowId?: string | null } | null;
        } | null)[]
      | null;
  } | null;
}

/**
 * Count a project's completed tasks: its own tasks that sit in one of its own
 * done columns. Both inputs are read from the project itself, so a task that
 * points at another project's column is never counted
 * @param project - Project with its done columns and per-column task counts
 */
const countCompletedTasks = (project: ProjectTaskCounts): number => {
  const doneColumnIds = new Set(
    (project.doneColumns?.nodes ?? []).flatMap((column) =>
      column ? [column.rowId] : [],
    ),
  );

  return (project.tasksByColumn?.groupedAggregates ?? []).reduce(
    (total, group) => {
      const columnId = group?.keys?.[0];
      if (!columnId || !doneColumnIds.has(columnId)) return total;

      return total + Number(group?.distinctCount?.rowId ?? 0);
    },
    0,
  );
};

export default countCompletedTasks;
