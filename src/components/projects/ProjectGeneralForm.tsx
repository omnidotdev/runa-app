import { Button } from "@omnidotdev/thornberry/button";
import { Input } from "@omnidotdev/thornberry/input";
import {
  SwitchControl,
  SwitchHiddenInput,
  SwitchRoot,
  SwitchThumb,
} from "@omnidotdev/thornberry/switch";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import {
  CheckIcon,
  CopyIcon,
  GlobeIcon,
  PenLineIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { Tooltip } from "@/components/core";
import {
  ProjectAvatar,
  ProjectBackgroundPicker,
  ProjectColorPicker,
} from "@/components/projects";
import {
  useProjectQuery,
  useProjectsQuery,
  useUpdateProjectMutation,
} from "@/generated/graphql";
import { BASE_URL } from "@/lib/config/env.config";
import { toastMutationError } from "@/lib/contentCheck/contentCheckToast";
import getSdk from "@/lib/graphql/getSdk";
import { useCurrentUserRole } from "@/lib/hooks/useCurrentUserRole";
import useForm from "@/lib/hooks/useForm";
import projectOptions from "@/lib/options/project.options";
import { Role } from "@/lib/permissions";
import generateSlug from "@/lib/util/generateSlug";
import getQueryKeyPrefix from "@/lib/util/getQueryKeyPrefix";
import { cn } from "@/lib/utils";

const routeApi = getRouteApi("/_app/@{$workspaceSlug}/$projectSlug/~/settings");

export default function ProjectGeneralForm() {
  const { workspaceSlug, projectSlug } = routeApi.useParams();
  const { projectId, organizationId } = routeApi.useLoaderData();
  const navigate = routeApi.useNavigate();

  const inputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const role = useCurrentUserRole(organizationId);
  const isMember = role === Role.Member;

  const { data: project } = useSuspenseQuery({
    ...projectOptions({ rowId: projectId }),
    select: (data) => data?.project,
  });

  const [isPublic, setIsPublic] = useState(project?.isPublic ?? false);

  const { mutate: updateProject } = useUpdateProjectMutation({
    meta: {
      invalidates: [
        getQueryKeyPrefix(useProjectQuery),
        getQueryKeyPrefix(useProjectsQuery),
      ],
    },
    onError: (error) => {
      toastMutationError(error, "Could not update project. Please try again.");
    },
    onSuccess: (_data, variables) => {
      if (variables.patch.slug && variables.patch.slug !== projectSlug) {
        navigate({
          to: "/@{$workspaceSlug}/$projectSlug/~/settings",
          params: { workspaceSlug, projectSlug: variables.patch.slug },
          replace: true,
        });
      }
    },
  });

  const form = useForm({
    defaultValues: {
      name: project?.name ?? "",
      prefix: project?.prefix ?? "",
      description: project?.description ?? "",
    },
    onSubmit: async ({ value }) => {
      const editNameSchema = z
        .object({
          name: z
            .string()
            .min(3, { error: "Name must be at least 3 characters." }),
          currentSlug: z.string(),
        })
        .check(async (ctx) => {
          const sdk = await getSdk();
          const updatedSlug = generateSlug(ctx.value.name);

          if (!updatedSlug?.length || updatedSlug === ctx.value.currentSlug)
            return z.NEVER;

          const { projects } = await sdk.Projects({ organizationId });

          if (projects?.nodes?.some((p) => p.slug === updatedSlug)) {
            ctx.issues.push({
              code: "custom",
              message: "Project slug already exists for this workspace.",
              input: ctx.value.name,
            });
          }
        });

      const prefixSchema = z
        .string()
        .min(1, { error: "Prefix must be at least 1 character." });

      const nameResult = await editNameSchema.safeParseAsync({
        name: value.name.trim(),
        currentSlug: project?.slug,
      });

      if (!nameResult.success) {
        setParseError(nameResult.error.issues[0].message);
        return;
      }

      const prefixResult = await prefixSchema.safeParseAsync(
        value.prefix.trim(),
      );

      if (!prefixResult.success) {
        setParseError(prefixResult.error.issues[0].message);
        return;
      }

      setParseError(null);
      updateProject({
        rowId: projectId,
        patch: {
          name: value.name.trim(),
          slug: generateSlug(value.name.trim()),
          prefix: value.prefix.trim(),
          description: value.description.trim() || null,
        },
      });

      setIsEditing(false);
    },
  });

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.setSelectionRange(
        inputRef.current.value.length,
        inputRef.current.value.length,
      );
    }
  }, [isEditing]);

  const handleCancel = () => {
    setIsEditing(false);
    setParseError(null);
    form.reset();
  };

  const canEdit = !isMember;
  const showEditButton = canEdit && !isEditing;
  const showEditActions = canEdit && isEditing;

  return (
    <div className="flex flex-col">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="flex flex-col divide-y"
      >
        <div className="flex h-10 items-center justify-between pb-1">
          <h2 className="text-base-700 dark:text-base-300 ml-2 flex items-center gap-2 text-sm font-medium lg:ml-0">
            General
          </h2>

          {showEditButton && (
            <Tooltip
              positioning={{ placement: "left" }}
              tooltip="Edit project details"
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Edit project details"
                  className="mr-2 size-7"
                  onClick={() => setIsEditing(true)}
                >
                  <PenLineIcon className="size-4" />
                </Button>
              }
            />
          )}

          {showEditActions && (
            <div className="flex items-center justify-between px-2 py-2">
              <div>
                {parseError && (
                  <p className="text-sm text-red-500">{parseError}</p>
                )}
              </div>

              <form.Subscribe
                selector={(state) => [
                  state.canSubmit,
                  state.isSubmitting,
                  state.isDefaultValue,
                ]}
              >
                {([canSubmit, isSubmitting, isDefaultValue]) => (
                  <div className="ml-2 flex items-center gap-1">
                    <Tooltip
                      tooltip="Cancel"
                      trigger={
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={handleCancel}
                          disabled={isSubmitting}
                          className="hover:text-destructive focus-visible:ring-destructive size-7 focus-visible:ring-offset-0"
                          aria-label="Cancel"
                        >
                          <XIcon className="size-4" />
                        </Button>
                      }
                    />

                    <Tooltip
                      tooltip="Save"
                      trigger={
                        <Button
                          type="submit"
                          variant="ghost"
                          size="icon"
                          disabled={
                            !canSubmit || isSubmitting || isDefaultValue
                          }
                          className="size-7 hover:text-green-500 focus-visible:ring-green-500 focus-visible:ring-offset-0"
                          aria-label="Save"
                        >
                          <CheckIcon className="size-4" />
                        </Button>
                      }
                    />
                  </div>
                )}
              </form.Subscribe>
            </div>
          )}
        </div>

        <div className="flex w-full items-center py-3">
          <ProjectAvatar
            projectId={projectId}
            name={project?.name ?? ""}
            image={project?.image}
            imageLqip={project?.imageLqip}
            disabled={!canEdit}
          />
        </div>

        <div
          className={cn(
            "group flex h-10 w-full items-center",
            isEditing && "bg-accent",
          )}
        >
          <div className="flex w-24 shrink-0 items-center pl-2">
            <span className="text-base-500 text-xs">Name</span>
          </div>

          <div className="flex flex-1 items-center gap-2">
            <ProjectColorPicker />

            <form.Field name="name">
              {(field) => (
                <Input
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={!isEditing}
                  placeholder="Project name"
                  className={cn(
                    "rounded border-0 shadow-none focus-visible:border-2 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-100",
                    isEditing &&
                      "border border-primary bg-background focus-visible:ring-0",
                  )}
                  autoComplete="off"
                />
              )}
            </form.Field>
          </div>
        </div>

        <div
          className={cn(
            "group flex h-10 w-full items-center",
            isEditing && "bg-accent",
          )}
        >
          <div className="flex w-24 shrink-0 items-center pl-2">
            <span className="text-base-500 text-xs">Prefix</span>
          </div>

          <form.Field name="prefix">
            {(field) => (
              <Input
                value={field.state.value}
                onChange={(e) =>
                  field.handleChange(e.target.value.toUpperCase())
                }
                disabled={!isEditing}
                placeholder="PROJ"
                className={cn(
                  "rounded border-0 shadow-none focus-visible:border-2 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-100",
                  isEditing &&
                    "border border-primary bg-background focus-visible:ring-0",
                )}
                autoComplete="off"
              />
            )}
          </form.Field>
        </div>

        <div
          className={cn(
            "group flex h-10 w-full items-center",
            isEditing && "bg-accent",
          )}
        >
          <div className="flex w-24 shrink-0 items-center pl-2">
            <span className="text-base-500 text-xs">Description</span>
          </div>

          <form.Field name="description">
            {(field) => (
              <Input
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                disabled={!isEditing}
                placeholder="Add a short description..."
                className={cn(
                  "rounded border-0 shadow-none focus-visible:border-2 focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-default disabled:opacity-100",
                  isEditing &&
                    "border border-primary bg-background focus-visible:ring-0",
                )}
                autoComplete="off"
              />
            )}
          </form.Field>
        </div>
      </form>

      {/* Visibility toggle — outside form since it takes immediate effect */}
      <div className="mt-6 flex flex-col">
        <h2 className="text-base-700 dark:text-base-300 mb-1 ml-2 flex h-10 items-center text-sm font-medium lg:ml-0">
          Visibility
        </h2>

        <div className="flex flex-col divide-y border-y">
          <div className="flex h-10 w-full items-center justify-between">
            <div className="flex items-center gap-3 pl-2 lg:pl-0">
              <GlobeIcon className="text-base-500 size-4" />
              <span className="text-sm">Public</span>
            </div>

            <div className="flex items-center gap-2 pr-2">
              <span className="text-base-500 text-xs">
                {isPublic
                  ? "Anyone with the link can view"
                  : "Only workspace members can access"}
              </span>
              <SwitchRoot
                checked={isPublic}
                onCheckedChange={({ checked }) => {
                  setIsPublic(checked);
                  updateProject({
                    rowId: projectId,
                    patch: { isPublic: checked },
                  });
                }}
                disabled={isMember}
              >
                <SwitchControl>
                  <SwitchThumb />
                </SwitchControl>
                <SwitchHiddenInput />
              </SwitchRoot>
            </div>
          </div>

          {isPublic && (
            <div className="flex h-10 w-full items-center justify-between">
              <div className="flex items-center gap-3 pl-2 lg:pl-0">
                <span className="text-base-500 text-sm">Share link</span>
              </div>

              <div className="flex items-center gap-2 pr-2">
                <code className="bg-base-100 dark:bg-base-800 rounded px-2 py-0.5 text-xs">
                  {BASE_URL}/workspaces/{workspaceSlug}/projects/
                  {projectSlug}?mode=public
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `${BASE_URL}/@${workspaceSlug}/${projectSlug}?mode=public`,
                    );
                    toast.success("Link copied to clipboard");
                  }}
                >
                  <CopyIcon className="size-3.5" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Board background — outside form since it takes immediate effect */}
      <div className="mt-6 flex flex-col">
        <h2 className="text-base-700 dark:text-base-300 mb-1 ml-2 flex h-10 items-center text-sm font-medium lg:ml-0">
          Background
        </h2>

        <div className="flex flex-col gap-2 border-y py-3">
          <p className="text-base-500 px-2 text-xs lg:px-0">
            A neutral surface, or a curated tint for the board.
          </p>
          <div className="px-2 lg:px-0">
            <ProjectBackgroundPicker disabled={!canEdit} />
          </div>
        </div>
      </div>
    </div>
  );
}
