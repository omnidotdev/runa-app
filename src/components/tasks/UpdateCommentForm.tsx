import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { useLoaderData, useRouteContext } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { RichTextEditor } from "@/components/core";
import { Button } from "@/components/ui/button";
import { useUpdatePostMutation } from "@/generated/graphql";
import { getMutationErrorMessage } from "@/lib/graphql/getMutationErrorMessage";
import taskOptions from "@/lib/options/task.options";
import { cn } from "@/lib/utils";

import type { EditorApi } from "@/components/core";

interface Props {
  post: {
    authorId: string;
    description: string;
    rowId: string;
  };
  isActive: boolean;
  onSetActive: (rowId: string | null) => void;
}

const UpdateCommentForm = ({ post, isActive, onSetActive }: Props) => {
  const editorApi = useRef<EditorApi | null>(null);

  const { taskId } = useLoaderData({
    from: "/_app/@{$workspaceSlug}/$projectSlug/$taskId",
  });

  const { session } = useRouteContext({
    from: "/_app/@{$workspaceSlug}/$projectSlug/$taskId",
  });

  const queryClient = useQueryClient();
  const taskQueryKey = taskOptions({ rowId: taskId }).queryKey;

  const { mutateAsync: updateComment } = useUpdatePostMutation({
    meta: {
      invalidates: [taskQueryKey],
    },
    onMutate: (variables) => {
      queryClient.setQueryData(
        taskQueryKey,
        // @ts-expect-error TODO type properly
        (prev) => ({
          ...prev,
          task: {
            ...prev?.task,
            posts: {
              nodes: prev?.task?.posts.nodes.map((p) => {
                if (p.rowId === post.rowId) {
                  return {
                    ...p,
                    description: variables.input.patch.description,
                  };
                }

                return p;
              }),
            },
          },
        }),
      );
    },
    // The refetch on settle restores the saved comment; say why
    onError: (error) => {
      toast.error(
        getMutationErrorMessage(
          error,
          "Could not update comment. Please try again.",
        ),
      );
    },
    onSettled: () => {
      onSetActive(null);
      form.reset();
    },
  });

  const form = useForm({
    defaultValues: {
      comment: post.description,
    },
    onSubmit: async ({ value }) => {
      if (post.authorId !== session?.user?.rowId) return;

      await updateComment({
        input: {
          rowId: post.rowId!,
          patch: {
            description: value.comment,
          },
        },
      });
    },
  });

  useEffect(() => {
    if (isActive) {
      // NB: when `isActive` changes, `editor` from `RichTextEditor` can re-mounted, so we set a small delay before focusing the element
      setTimeout(() => editorApi.current?.focus(), 200);
    }
  }, [isActive]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="flex flex-col gap-2"
    >
      <form.Field name="comment">
        {(field) => (
          <RichTextEditor
            editorApi={editorApi}
            // NB: important to not use `field.state.value` for default content, because the `editor` uses `defaultContent` in the dependency array
            defaultContent={post.description}
            onUpdate={({ getHTML }) => {
              field.handleChange(getHTML());
            }}
            className={cn(
              "mt-1 w-full text-foreground text-sm transition-[color,box-shadow]",
              isActive
                ? "rounded-lg bg-background focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-1 focus-within:ring-offset-background"
                : "pointer-events-none min-h-0 border-0 p-0 shadow-none",
            )}
            editorClassName={
              isActive ? "max-h-64 min-h-[44px] overflow-y-auto" : "min-h-0"
            }
            skeletonClassName="mt-1 h-9 w-full"
            tabIndex={isActive ? 0 : -1}
            editable={isActive}
          />
        )}
      </form.Field>

      {isActive && (
        <div className="mt-4 flex justify-end gap-2">
          <Button
            onClick={() => {
              onSetActive(null);
              form.reset();
            }}
            variant="outline"
            tabIndex={0}
          >
            Cancel
          </Button>

          <form.Subscribe
            selector={(state) => [
              state.canSubmit,
              state.isSubmitting,
              state.isDefaultValue,
            ]}
          >
            {([canSubmit, isSubmitting, isDefaultValue]) => (
              <Button
                type="submit"
                disabled={!canSubmit || isSubmitting || isDefaultValue}
                tabIndex={0}
              >
                Update
              </Button>
            )}
          </form.Subscribe>
        </div>
      )}
    </form>
  );
};

export default UpdateCommentForm;
