import { parse } from "graphql";
import { gql } from "graphql-request";

import { ProjectBySlugDocument } from "@/generated/graphql";
import gatekeeperOrg from "@/lib/config/gatekeeper";
import { getGraphQLClient } from "@/lib/graphql/graphqlClientFactory";
import { buildTaskDisplayKey, stripMarkup } from "@/lib/util/taskUrl";

import type {
  ProjectBySlugQuery,
  ProjectBySlugQueryVariables,
} from "@/generated/graphql";
import type { OgCardInput } from "./renderOgImage";

type OgTask = {
  number: number;
  content?: string | null;
  description?: string | null;
  column?: { title?: string | null } | null;
};

type OgTaskProject = {
  name: string;
  color?: string | null;
  prefix?: string | null;
  isPublic: boolean;
  tasks: { nodes: OgTask[] };
};

const OG_TASK_QUERY = `
  query OgTask($slug: String!, $organizationId: String!, $number: Int!) {
    projectBySlugAndOrganizationId(slug: $slug, organizationId: $organizationId) {
      name
      color
      prefix
      isPublic
      tasks(condition: { number: $number }, first: 1) {
        nodes {
          number
          content
          description
          column {
            title
          }
        }
      }
    }
  }
`;

/**
 * Resolve an organization id from its workspace slug, or null when unknown.
 */
const resolveOrganizationId = async (slug: string): Promise<string | null> => {
  try {
    // handles are stored lowercase
    const org = await gatekeeperOrg.fetchOrganizationBySlug(slug.toLowerCase());
    return org?.id ?? null;
  } catch {
    return null;
  }
};

const fetchProject = async (
  slug: string,
  organizationId: string,
): Promise<ProjectBySlugQuery["projectBySlugAndOrganizationId"] | null> => {
  try {
    const client = getGraphQLClient();
    const document = parse(gql`${ProjectBySlugDocument}`);
    const data = await client.request<ProjectBySlugQuery>(document, {
      slug,
      organizationId,
    } satisfies ProjectBySlugQueryVariables);
    return data.projectBySlugAndOrganizationId ?? null;
  } catch {
    return null;
  }
};

const fetchTask = async (
  slug: string,
  organizationId: string,
  number: number,
): Promise<{ project: OgTaskProject; task: OgTask } | null> => {
  try {
    const client = getGraphQLClient();
    const document = parse(gql`${OG_TASK_QUERY}`);
    const data = await client.request<{
      projectBySlugAndOrganizationId?: OgTaskProject | null;
    }>(document, { slug, organizationId, number });
    const project = data.projectBySlugAndOrganizationId;
    const task = project?.tasks.nodes[0];
    // only tasks in a public project get a share card, never a private one's
    // content for an anonymous (unfurler) request
    if (!project || !project.isPublic || !task) return null;
    return { project, task };
  } catch {
    return null;
  }
};

/**
 * Resolve what a project's card renders, or null when the project is unknown
 * or private.
 * @param workspaceSlug - Workspace slug.
 * @param projectSlug - Project slug.
 */
export const loadProjectCardInput = async (
  workspaceSlug: string,
  projectSlug: string,
): Promise<OgCardInput | null> => {
  const organizationId = await resolveOrganizationId(workspaceSlug);
  if (!organizationId) return null;

  const project = await fetchProject(projectSlug, organizationId);
  // only public projects get a share card: a private project's name and
  // description must never render for an anonymous (unfurler) request
  if (!project || !project.isPublic) return null;

  return {
    title: project.name,
    description: project.description,
    workspaceSlug,
    accent: project.color,
  };
};

/**
 * Resolve what a task's card renders, or null when the task is unknown or its
 * project is private.
 * @param workspaceSlug - Workspace slug.
 * @param projectSlug - Project slug.
 * @param numberParam - The task's number, as it appears in the URL.
 */
export const loadTaskCardInput = async (
  workspaceSlug: string,
  projectSlug: string,
  numberParam: string,
): Promise<OgCardInput | null> => {
  const number = Number(numberParam);
  if (!Number.isInteger(number)) return null;

  const organizationId = await resolveOrganizationId(workspaceSlug);
  if (!organizationId) return null;

  const result = await fetchTask(projectSlug, organizationId, number);
  if (!result) return null;

  const { project, task } = result;
  const key = buildTaskDisplayKey({
    prefix: project.prefix,
    number: task.number,
  });
  const column = task.column?.title;
  const title = task.content ? stripMarkup(task.content) : "Task";

  return {
    title: title || "Task",
    description: task.description ? stripMarkup(task.description) : null,
    workspaceSlug,
    eyebrow: column ? `${key} · ${column}` : key,
    accent: project.color,
  };
};
