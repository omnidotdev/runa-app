import {
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
} from "@omnidotdev/thornberry/avatar";
import { CardContent, CardHeader, CardRoot } from "@omnidotdev/thornberry/card";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useLoaderData } from "@tanstack/react-router";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { MoreHorizontalIcon, PenLineIcon, Trash2Icon } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";

import { LinkPreviews, RichTextEditor, Tooltip } from "@/components/core";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  MenuContent,
  MenuItem,
  MenuPositioner,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";
import { useDeletePostMutation } from "@/generated/graphql";
import useDialogStore, { DialogType } from "@/lib/hooks/store/useDialogStore";
import useViewer from "@/lib/hooks/useViewer";
import taskOptions from "@/lib/options/task.options";
import { canEditTask, canManageComment, isAuthor } from "@/lib/permissions";
import { cn } from "@/lib/utils";
import CommentEmojiPicker from "./CommentEmojiPicker";
import CreateComment from "./CreateComment";
import PostEmojis from "./PostEmojis";
import UpdateCommentForm from "./UpdateCommentForm";

import type { EditorApi } from "@/components/core";
import type { TaskQuery } from "@/generated/graphql";

dayjs.extend(relativeTime);

/** Marks a control a workspace admin sees on someone else's comment */
const AdminTag = () => (
  <span className="bg-base-100 text-base-500 dark:bg-base-800 ml-auto rounded px-1.5 py-0.5 text-[10px] font-medium tracking-wide uppercase">
    Admin
  </span>
);

interface CommentToDelete {
  rowId: string;
  /** Author's name, or null when the viewer wrote the comment */
  authorName: string | null;
}

const Comments = () => {
  const { taskId } = useLoaderData({
    from: "/_app/@{$workspaceSlug}/$projectSlug/$taskId",
  });

  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [commentToDelete, setCommentToDelete] =
    useState<CommentToDelete | null>(null);

  const { data: task } = useSuspenseQuery({
    ...taskOptions({ rowId: taskId }),
    select: (data) => data?.task,
  });

  // UX only, the API refuses the same writes: a comment is edited or deleted by
  // its author or a workspace admin
  const viewer = useViewer();

  const endRef = useRef<HTMLDivElement | null>(null);
  const prevLengthRef = useRef<number>(task?.posts?.nodes?.length ?? 0);

  // shared handle so the empty-state prompt can focus the composer footer
  const commentEditorApi = useRef<EditorApi | null>(null);

  const commentCount = task?.posts?.nodes?.length ?? 0;

  const taskQueryKey = taskOptions({ rowId: taskId }).queryKey;

  const queryClient = useQueryClient();

  const { mutate: deletePost, isPending: isDeletingPost } =
    useDeletePostMutation({
      meta: {
        invalidates: [taskQueryKey],
        // the settled refetch brings a refused comment back
        errorMessage: "Couldn't delete the comment. Please try again.",
      },
      // Optimistically remove the comment so it disappears immediately
      onMutate: (variables) => {
        queryClient.setQueryData<TaskQuery>(taskQueryKey, (old) => {
          if (!old?.task) return old;
          const { posts } = old.task;
          const nodes = posts.nodes.filter(
            (post) => post.rowId !== variables.rowId,
          );
          return {
            ...old,
            task: {
              ...old.task,
              posts: { ...posts, totalCount: nodes.length, nodes },
            },
          };
        });
      },
    });

  const {
    isOpen: isDeleteCommentDialogOpen,
    setIsOpen: setIsDeleteCommentDialogOpen,
  } = useDialogStore({
    type: DialogType.DeleteComment,
  });

  useEffect(() => {
    const currentLength = task?.posts?.nodes?.length ?? 0;

    // Only scroll if a comment was added (length increased)
    if (currentLength > prevLengthRef.current) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    // Update previous length
    prevLengthRef.current = currentLength;
  }, [task?.posts?.nodes?.length]);

  return (
    <>
      <CardRoot className="p-0 shadow-none">
        <CardHeader className="bg-base-50 dark:bg-base-800 flex h-10 flex-row items-center gap-2 rounded-t-xl border-b px-3">
          <h3 className="text-base-900 dark:text-base-100 text-sm font-medium">
            Comments
          </h3>
          {commentCount > 0 && (
            <span className="bg-base-200 text-base-600 dark:bg-base-700 dark:text-base-300 rounded-full px-1.5 py-0.5 text-xs font-medium tabular-nums">
              {commentCount}
            </span>
          )}
        </CardHeader>

        <CardContent className="no-scrollbar max-h-120 overflow-auto p-0">
          {commentCount ? (
            <div className="grid gap-0">
              {task?.posts?.nodes?.map((post, index) => {
                const isOwnPost = isAuthor(viewer, post.authorId);
                const canManage = canManageComment(viewer, post.authorId);

                return (
                  <div
                    key={post?.rowId}
                    className={cn(
                      "group relative flex w-full p-3",
                      index === task.posts.nodes.length - 1
                        ? "border-0"
                        : "border-b",
                    )}
                  >
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <AvatarRoot size="xs" className="size-6! border">
                          <AvatarImage
                            src={post?.author?.avatarUrl ?? undefined}
                            alt={post?.author?.name}
                          />
                          <AvatarFallback>
                            {post?.author?.name.charAt(0)}
                          </AvatarFallback>
                        </AvatarRoot>
                        <span className="text-base-900 dark:text-base-100 text-sm font-medium">
                          {post?.author?.name ?? "Anonymous"}
                        </span>

                        <Tooltip
                          tooltip={dayjs(post.createdAt).format(
                            "MMM D, YYYY [at] h:mm A",
                          )}
                          trigger={
                            <span className="text-base-500 dark:text-base-400 cursor-default text-xs">
                              {dayjs(post.createdAt).fromNow()}
                            </span>
                          }
                        />

                        <div className="ml-auto flex items-center gap-2">
                          {canManage && (
                            <MenuRoot
                              positioning={{
                                strategy: "fixed",
                                placement: "left",
                              }}
                            >
                              <MenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-base-400 size-7"
                                  aria-label="More options"
                                >
                                  <MoreHorizontalIcon />
                                </Button>
                              </MenuTrigger>

                              <MenuPositioner>
                                <MenuContent className="focus-within:outline-none">
                                  <MenuItem
                                    value="edit"
                                    onClick={() => setActivePostId(post.rowId!)}
                                  >
                                    <PenLineIcon />
                                    <span>Edit</span>
                                    {!isOwnPost && <AdminTag />}
                                  </MenuItem>

                                  <MenuItem
                                    value="delete"
                                    variant="destructive"
                                    onClick={() => {
                                      setCommentToDelete({
                                        rowId: post.rowId!,
                                        authorName: isOwnPost
                                          ? null
                                          : (post.author?.name ?? "Anonymous"),
                                      });
                                      setIsDeleteCommentDialogOpen(true);
                                    }}
                                  >
                                    <Trash2Icon />
                                    <span>Delete</span>
                                    {!isOwnPost && <AdminTag />}
                                  </MenuItem>
                                </MenuContent>
                              </MenuPositioner>
                            </MenuRoot>
                          )}
                        </div>
                      </div>

                      {canManage ? (
                        <UpdateCommentForm
                          post={{
                            description: post.description!,
                            rowId: post.rowId,
                          }}
                          isActive={activePostId === post.rowId}
                          onSetActive={(id) => setActivePostId(id)}
                        />
                      ) : (
                        <RichTextEditor
                          defaultContent={post.description!}
                          className="text-foreground min-h-0 border-0 p-0 px-3 py-2 text-sm"
                          editorClassName="min-h-0"
                          skeletonClassName="h-[38.75px]"
                          editable={false}
                        />
                      )}

                      <LinkPreviews content={post.description} />

                      <Suspense
                        fallback={<CommentEmojiPicker postId={post.rowId!} />}
                      >
                        <PostEmojis postId={post.rowId!} />
                      </Suspense>
                    </div>
                  </div>
                );
              })}

              <div ref={endRef} />
            </div>
          ) : (
            <p className="text-muted-foreground flex items-center justify-center p-4 text-sm">
              No comments yet
            </p>
          )}
        </CardContent>

        <div className="border-t p-3">
          <CreateComment
            editorApi={commentEditorApi}
            // a pasted image is filed on the task before the comment exists,
            // which the API takes only from the task's author or an admin
            allowImageUpload={canEditTask(viewer, task?.authorId)}
          />
        </div>
      </CardRoot>

      <ConfirmDialog
        open={isDeleteCommentDialogOpen}
        onOpenChange={setIsDeleteCommentDialogOpen}
        title={
          commentToDelete?.authorName
            ? `Delete ${commentToDelete.authorName}'s comment?`
            : "Delete your comment?"
        }
        description="The comment and its reactions are removed for everyone. This action cannot be undone."
        confirmLabel="Delete"
        isPending={isDeletingPost}
        onConfirm={() => {
          if (!commentToDelete) return;

          deletePost(
            { rowId: commentToDelete.rowId },
            { onSettled: () => setIsDeleteCommentDialogOpen(false) },
          );
        }}
      />
    </>
  );
};

export default Comments;
