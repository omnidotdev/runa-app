import { Draggable } from "@hello-pangea/dnd";

import { PriorityIcon } from "@/components/tasks";
import { cn } from "@/lib/utils";

import type { ReactNode } from "react";
import type { TaskFragment } from "@/generated/graphql";

interface Props {
  draggableId: string;
  index: number;
  displayId: string;
  priority?: TaskFragment["priority"] | null;
  content: ReactNode;
  assignees?: ReactNode;
  labels?: ReactNode;
  footer?: ReactNode;
  isFirst?: boolean;
  /** Keep the card in place, e.g. for a viewer who may not move the task */
  isDragDisabled?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onKeyDown?: (evt: React.KeyboardEvent) => void;
}

/**
 * Shared base component for board items (main app and demo)
 */
const BoardItemBase = ({
  draggableId,
  index,
  displayId,
  priority,
  content,
  assignees,
  labels,
  footer,
  isFirst,
  isDragDisabled,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
}: Props) => (
  <Draggable
    draggableId={draggableId}
    index={index}
    isDragDisabled={isDragDisabled}
  >
    {(provided, snapshot) => (
      <div
        ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        style={{
          ...provided.draggableProps.style,
          opacity: snapshot.isDragging ? 1 : undefined,
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onClick={() => {
          if (!snapshot.isDragging) {
            onClick?.();
          }
        }}
        className={cn(
          "mb-2 h-35 shrink-0 cursor-pointer overflow-hidden border bg-background p-3 outline-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-border",
          isFirst ? "rounded-xl" : "rounded-lg",
          snapshot.isDragging
            ? "cursor-grabbing shadow-xl ring-2 ring-primary-500/30"
            : "hover:shadow-sm dark:shadow-gray-400/10",
        )}
      >
        <div className="flex h-full flex-col overflow-hidden">
          {/* The card height is fixed and the content is a client-only rich
              text editor that mounts taller than its skeleton. Keep the content
              row `min-h-0 flex-1 overflow-hidden` so the editor is clipped, and
              the labels/footer row `shrink-0` so it stays pinned and visible.
              Do not swap these for `mt-auto`: that lets tall content push the
              labels below the clip line and they vanish */}
          <div className="flex min-h-0 flex-1 items-start gap-2 overflow-hidden">
            <div className="mt-0.5 min-w-0 flex-1 overflow-hidden">
              <div className="flex items-center gap-1.5">
                {priority && (
                  <PriorityIcon
                    priority={priority}
                    className="size-2.5 shrink-0 opacity-60"
                  />
                )}
                <span className="text-base-400 dark:text-base-400 shrink-0 font-mono text-xs font-medium">
                  {displayId}
                </span>
              </div>

              <div className="text-foreground line-clamp-2 py-2 text-xs">
                {content}
              </div>
            </div>

            {assignees}
          </div>

          <div className="flex shrink-0 items-end justify-between gap-2">
            {labels}
            {footer}
          </div>
        </div>
      </div>
    )}
  </Draggable>
);

export default BoardItemBase;
