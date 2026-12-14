import { CardContent, CardHeader, CardRoot } from "@omnidotdev/thornberry/card";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { DownloadIcon, FileIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Image } from "@/components/core/Image";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import { useTaskActivityQuery } from "@/generated/graphql";
import useTier from "@/lib/hooks/useTier";
import { formatFileSize, validateFile } from "@/lib/media/mediaConfig";
import {
  deleteAttachment,
  uploadAttachment,
} from "@/lib/media/uploadAttachment";
import taskAttachmentsOptions from "@/lib/options/taskAttachments.options";
import { getMaxAttachmentBytes } from "@/lib/types/tier";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import { cn } from "@/lib/utils";

interface AttachmentMetadata {
  thumbnailUrl?: string;
  lqip?: string;
}

interface Props {
  taskId: string;
  /** Workspace that owns the task, used to resolve the tier attachment cap */
  organizationId?: string;
  /** Whether the viewer may upload files to the task (hides the uploader when false) */
  canUpload: boolean;
  /** Whether the viewer may remove an attachment, given who uploaded it */
  canDelete: (uploaderId: string | null | undefined) => boolean;
}

const AttachmentsSection = ({
  taskId,
  organizationId,
  canUpload,
  canDelete,
}: Props) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  // the target outlives the dialog so its name stays put while it animates closed
  const [attachmentToDelete, setAttachmentToDelete] = useState<{
    id: string;
    filename: string;
  } | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const tier = useTier(organizationId);
  const maxAttachmentBytes = getMaxAttachmentBytes(tier);

  const options = taskAttachmentsOptions({ taskId });
  const { data } = useQuery({
    ...options,
    select: (result) => result?.attachments?.nodes ?? [],
  });
  const attachments = data ?? [];

  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: options.queryKey });
    await queryClient.invalidateQueries({
      queryKey: getQueryKeyPrefix(useTaskActivityQuery),
    });
  };

  const uploadFiles = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (!list.length) return;

    setIsUploading(true);
    try {
      for (const file of list) {
        const advisory = validateFile(file, maxAttachmentBytes);
        if (advisory) {
          // A size rejection is a plan limit; offer an upgrade path. An empty
          // file is not, so keep that as a plain error.
          const isSizeLimit = file.size > 0;
          toast.error(`${file.name}: ${advisory}`, {
            action: isSizeLimit
              ? {
                  label: "Upgrade",
                  onClick: () => navigate({ to: "/pricing" }),
                }
              : undefined,
          });
          continue;
        }
        try {
          await uploadAttachment(file, taskId);
        } catch (error) {
          toast.error(
            error instanceof Error
              ? error.message
              : `Failed to upload ${file.name}`,
          );
        }
      }
      await invalidate();
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!attachmentToDelete) return;

    const { id, filename } = attachmentToDelete;

    setIsDeleting(true);
    try {
      await deleteAttachment(id);
      await invalidate();
      toast.success(`Deleted ${filename}`);
    } catch {
      // generic on purpose, a refusal included: the server's reason stays server-side
      toast.error(`Couldn't delete ${filename}. Please try again.`);
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
    }
  };

  if (!canUpload && attachments.length === 0) return null;

  return (
    <CardRoot className="p-0 shadow-none">
      <CardHeader className="bg-base-50 dark:bg-base-800 flex h-10 flex-row items-center justify-between rounded-t-xl border-b px-3">
        <h3 className="text-base-900 dark:text-base-100 text-sm font-medium">
          Attachments{attachments.length ? ` (${attachments.length})` : ""}
        </h3>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 p-3">
        {attachments.length > 0 && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {attachments.map((attachment) => {
              const metadata = (attachment?.metadata ??
                {}) as AttachmentMetadata;
              const id = attachment?.rowId as string;
              const filename = attachment?.filename ?? "file";

              return (
                <div
                  key={id}
                  className="group bg-base-50 dark:bg-base-900 relative overflow-hidden rounded-lg border"
                >
                  {attachment?.kind === "image" ? (
                    <a href={attachment.url} target="_blank" rel="noreferrer">
                      <Image
                        src={attachment.url}
                        alt={filename}
                        lqip={metadata.lqip}
                        sizes="(min-width: 640px) 33vw, 50vw"
                        className="aspect-video w-full"
                      />
                    </a>
                  ) : attachment?.kind === "video" ? (
                    <video
                      src={attachment.url}
                      controls
                      className="aspect-video w-full bg-black object-contain"
                    >
                      <track kind="captions" />
                    </video>
                  ) : (
                    <a
                      href={attachment?.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex aspect-video w-full flex-col items-center justify-center gap-1 p-2 text-center"
                    >
                      <FileIcon className="text-base-500 size-6" />
                      <span className="text-base-700 dark:text-base-300 line-clamp-2 w-full text-xs break-all">
                        {filename}
                      </span>
                    </a>
                  )}

                  <div className="bg-base-100 dark:bg-base-800 flex items-center justify-between gap-1 border-t px-2 py-1">
                    <span className="text-base-500 truncate text-xs">
                      {formatFileSize(attachment?.fileSize ?? 0)}
                    </span>
                    <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <a
                        href={attachment?.url}
                        download={filename}
                        className="hover:bg-base-200 dark:hover:bg-base-700 rounded p-1"
                        aria-label="Download"
                      >
                        <DownloadIcon className="text-base-500 size-3.5" />
                      </a>
                      {canDelete(attachment?.authorId) && (
                        <button
                          type="button"
                          onClick={() => {
                            setAttachmentToDelete({ id, filename });
                            setIsDeleteDialogOpen(true);
                          }}
                          className="hover:bg-base-200 dark:hover:bg-base-700 rounded p-1"
                          aria-label="Delete"
                        >
                          <Trash2Icon className="size-3.5 text-red-500" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {canUpload && (
          <>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                void uploadFiles(event.dataTransfer.files);
              }}
              className={cn(
                "flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-base-300 border-dashed p-4 text-sm transition-colors hover:bg-base-50 dark:border-base-700 dark:hover:bg-base-800",
                isDragging && "border-primary bg-primary/5",
              )}
            >
              <UploadIcon className="text-base-500 size-4" />
              <span className="text-base-600 dark:text-base-400">
                {isUploading
                  ? "Uploading..."
                  : "Drag files here or click to upload"}
              </span>
            </button>
            <input
              ref={inputRef}
              type="file"
              multiple
              hidden
              onChange={(event) => {
                if (event.target.files) void uploadFiles(event.target.files);
                event.target.value = "";
              }}
            />
          </>
        )}
      </CardContent>

      <ConfirmDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title={`Delete "${attachmentToDelete?.filename ?? "this file"}"?`}
        description="The file is removed from this task for everyone. This action cannot be undone."
        confirmLabel="Delete"
        isPending={isDeleting}
        onConfirm={handleDelete}
      />
    </CardRoot>
  );
};

export default AttachmentsSection;
