// @ts-nocheck
import * as Types from './generated';

import { graphql, type GraphQLResponseResolver, type RequestHandlerOptions } from 'msw'

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateAssigneeMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createAssignee }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateAssigneeMutation = (resolver: GraphQLResponseResolver<Types.CreateAssigneeMutation, Types.CreateAssigneeMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateAssigneeMutation, Types.CreateAssigneeMutationVariables>(
    'CreateAssignee',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteAssigneeMutation(
 *   ({ query, variables }) => {
 *     const { taskId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteAssignee }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteAssigneeMutation = (resolver: GraphQLResponseResolver<Types.DeleteAssigneeMutation, Types.DeleteAssigneeMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteAssigneeMutation, Types.DeleteAssigneeMutationVariables>(
    'DeleteAssignee',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateCalendarFeedTokenMutation(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { createCalendarFeedToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateCalendarFeedTokenMutation = (resolver: GraphQLResponseResolver<Types.CreateCalendarFeedTokenMutation, Types.CreateCalendarFeedTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateCalendarFeedTokenMutation, Types.CreateCalendarFeedTokenMutationVariables>(
    'CreateCalendarFeedToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateMyCalendarFeedTokenMutation(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { createMyCalendarFeedToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateMyCalendarFeedTokenMutation = (resolver: GraphQLResponseResolver<Types.CreateMyCalendarFeedTokenMutation, Types.CreateMyCalendarFeedTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateMyCalendarFeedTokenMutation, Types.CreateMyCalendarFeedTokenMutationVariables>(
    'CreateMyCalendarFeedToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRevokeCalendarFeedTokenMutation(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { revokeCalendarFeedToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRevokeCalendarFeedTokenMutation = (resolver: GraphQLResponseResolver<Types.RevokeCalendarFeedTokenMutation, Types.RevokeCalendarFeedTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RevokeCalendarFeedTokenMutation, Types.RevokeCalendarFeedTokenMutationVariables>(
    'RevokeCalendarFeedToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRevokeMyCalendarFeedTokenMutation(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { revokeMyCalendarFeedToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRevokeMyCalendarFeedTokenMutation = (resolver: GraphQLResponseResolver<Types.RevokeMyCalendarFeedTokenMutation, Types.RevokeMyCalendarFeedTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RevokeMyCalendarFeedTokenMutation, Types.RevokeMyCalendarFeedTokenMutationVariables>(
    'RevokeMyCalendarFeedToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateColumnMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateColumnMutation = (resolver: GraphQLResponseResolver<Types.CreateColumnMutation, Types.CreateColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateColumnMutation, Types.CreateColumnMutationVariables>(
    'CreateColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteColumnMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteColumnMutation = (resolver: GraphQLResponseResolver<Types.DeleteColumnMutation, Types.DeleteColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteColumnMutation, Types.DeleteColumnMutationVariables>(
    'DeleteColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateColumnMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateColumnMutation = (resolver: GraphQLResponseResolver<Types.UpdateColumnMutation, Types.UpdateColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateColumnMutation, Types.UpdateColumnMutationVariables>(
    'UpdateColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreatePostEmojiMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createEmoji }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreatePostEmojiMutation = (resolver: GraphQLResponseResolver<Types.CreatePostEmojiMutation, Types.CreatePostEmojiMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreatePostEmojiMutation, Types.CreatePostEmojiMutationVariables>(
    'CreatePostEmoji',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeletePostEmojiMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteEmoji }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeletePostEmojiMutation = (resolver: GraphQLResponseResolver<Types.DeletePostEmojiMutation, Types.DeletePostEmojiMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeletePostEmojiMutation, Types.DeletePostEmojiMutationVariables>(
    'DeletePostEmoji',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdatePostEmojiMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { updateEmoji }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdatePostEmojiMutation = (resolver: GraphQLResponseResolver<Types.UpdatePostEmojiMutation, Types.UpdatePostEmojiMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdatePostEmojiMutation, Types.UpdatePostEmojiMutationVariables>(
    'UpdatePostEmoji',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateLabelMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createLabel }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateLabelMutation = (resolver: GraphQLResponseResolver<Types.CreateLabelMutation, Types.CreateLabelMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateLabelMutation, Types.CreateLabelMutationVariables>(
    'CreateLabel',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteLabelMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteLabel }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteLabelMutation = (resolver: GraphQLResponseResolver<Types.DeleteLabelMutation, Types.DeleteLabelMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteLabelMutation, Types.DeleteLabelMutationVariables>(
    'DeleteLabel',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateLabelMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateLabel }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateLabelMutation = (resolver: GraphQLResponseResolver<Types.UpdateLabelMutation, Types.UpdateLabelMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateLabelMutation, Types.UpdateLabelMutationVariables>(
    'UpdateLabel',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateNotificationPreferenceMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createNotificationPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateNotificationPreferenceMutation = (resolver: GraphQLResponseResolver<Types.CreateNotificationPreferenceMutation, Types.CreateNotificationPreferenceMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateNotificationPreferenceMutation, Types.CreateNotificationPreferenceMutationVariables>(
    'CreateNotificationPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateNotificationPreferenceMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateNotificationPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateNotificationPreferenceMutation = (resolver: GraphQLResponseResolver<Types.UpdateNotificationPreferenceMutation, Types.UpdateNotificationPreferenceMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateNotificationPreferenceMutation, Types.UpdateNotificationPreferenceMutationVariables>(
    'UpdateNotificationPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreatePostMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createPost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreatePostMutation = (resolver: GraphQLResponseResolver<Types.CreatePostMutation, Types.CreatePostMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreatePostMutation, Types.CreatePostMutationVariables>(
    'CreatePost',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeletePostMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deletePost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeletePostMutation = (resolver: GraphQLResponseResolver<Types.DeletePostMutation, Types.DeletePostMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeletePostMutation, Types.DeletePostMutationVariables>(
    'DeletePost',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdatePostMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { updatePost }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdatePostMutation = (resolver: GraphQLResponseResolver<Types.UpdatePostMutation, Types.UpdatePostMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdatePostMutation, Types.UpdatePostMutationVariables>(
    'UpdatePost',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRevokeProductProjectGrantMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { revokeProductProjectGrant }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRevokeProductProjectGrantMutation = (resolver: GraphQLResponseResolver<Types.RevokeProductProjectGrantMutation, Types.RevokeProductProjectGrantMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RevokeProductProjectGrantMutation, Types.RevokeProductProjectGrantMutationVariables>(
    'RevokeProductProjectGrant',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectColumnMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createProjectColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectColumnMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectColumnMutation, Types.CreateProjectColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectColumnMutation, Types.CreateProjectColumnMutationVariables>(
    'CreateProjectColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectColumnMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProjectColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectColumnMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectColumnMutation, Types.DeleteProjectColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectColumnMutation, Types.DeleteProjectColumnMutationVariables>(
    'DeleteProjectColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateProjectColumnMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateProjectColumn }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateProjectColumnMutation = (resolver: GraphQLResponseResolver<Types.UpdateProjectColumnMutation, Types.UpdateProjectColumnMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateProjectColumnMutation, Types.UpdateProjectColumnMutationVariables>(
    'UpdateProjectColumn',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectLinkMutation(
 *   ({ query, variables }) => {
 *     const { projectLink } = variables;
 *     return HttpResponse.json({
 *       data: { createProjectLink }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectLinkMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectLinkMutation, Types.CreateProjectLinkMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectLinkMutation, Types.CreateProjectLinkMutationVariables>(
    'CreateProjectLink',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectLinkMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProjectLink }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectLinkMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectLinkMutation, Types.DeleteProjectLinkMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectLinkMutation, Types.DeleteProjectLinkMutationVariables>(
    'DeleteProjectLink',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateProjectLinkMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateProjectLink }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateProjectLinkMutation = (resolver: GraphQLResponseResolver<Types.UpdateProjectLinkMutation, Types.UpdateProjectLinkMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateProjectLinkMutation, Types.UpdateProjectLinkMutationVariables>(
    'UpdateProjectLink',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateProjectMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateProjectMutation = (resolver: GraphQLResponseResolver<Types.CreateProjectMutation, Types.CreateProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateProjectMutation, Types.CreateProjectMutationVariables>(
    'CreateProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteProjectMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteProjectMutation = (resolver: GraphQLResponseResolver<Types.DeleteProjectMutation, Types.DeleteProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteProjectMutation, Types.DeleteProjectMutationVariables>(
    'DeleteProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateProjectMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateProject }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateProjectMutation = (resolver: GraphQLResponseResolver<Types.UpdateProjectMutation, Types.UpdateProjectMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateProjectMutation, Types.UpdateProjectMutationVariables>(
    'UpdateProject',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateSettingMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateSetting }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateSettingMutation = (resolver: GraphQLResponseResolver<Types.UpdateSettingMutation, Types.UpdateSettingMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateSettingMutation, Types.UpdateSettingMutationVariables>(
    'UpdateSetting',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateTaskLabelMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createTaskLabel }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateTaskLabelMutation = (resolver: GraphQLResponseResolver<Types.CreateTaskLabelMutation, Types.CreateTaskLabelMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateTaskLabelMutation, Types.CreateTaskLabelMutationVariables>(
    'CreateTaskLabel',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteTaskLabelMutation(
 *   ({ query, variables }) => {
 *     const { taskId, labelId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteTaskLabel }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteTaskLabelMutation = (resolver: GraphQLResponseResolver<Types.DeleteTaskLabelMutation, Types.DeleteTaskLabelMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteTaskLabelMutation, Types.DeleteTaskLabelMutationVariables>(
    'DeleteTaskLabel',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateTaskMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createTask }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateTaskMutation = (resolver: GraphQLResponseResolver<Types.CreateTaskMutation, Types.CreateTaskMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateTaskMutation, Types.CreateTaskMutationVariables>(
    'CreateTask',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteTaskMutation(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { deleteTask }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteTaskMutation = (resolver: GraphQLResponseResolver<Types.DeleteTaskMutation, Types.DeleteTaskMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteTaskMutation, Types.DeleteTaskMutationVariables>(
    'DeleteTask',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMoveTaskMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { moveTask }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMoveTaskMutation = (resolver: GraphQLResponseResolver<Types.MoveTaskMutation, Types.MoveTaskMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.MoveTaskMutation, Types.MoveTaskMutationVariables>(
    'MoveTask',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateTaskMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateTask }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateTaskMutation = (resolver: GraphQLResponseResolver<Types.UpdateTaskMutation, Types.UpdateTaskMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateTaskMutation, Types.UpdateTaskMutationVariables>(
    'UpdateTask',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateApiTokenMutation(
 *   ({ query, variables }) => {
 *     const { organizationId, name, scopes } = variables;
 *     return HttpResponse.json({
 *       data: { createApiToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateApiTokenMutation = (resolver: GraphQLResponseResolver<Types.CreateApiTokenMutation, Types.CreateApiTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateApiTokenMutation, Types.CreateApiTokenMutationVariables>(
    'CreateApiToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRevokeApiTokenMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { revokeApiToken }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRevokeApiTokenMutation = (resolver: GraphQLResponseResolver<Types.RevokeApiTokenMutation, Types.RevokeApiTokenMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RevokeApiTokenMutation, Types.RevokeApiTokenMutationVariables>(
    'RevokeApiToken',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateUserPreferenceMutation(
 *   ({ query, variables }) => {
 *     const { input } = variables;
 *     return HttpResponse.json({
 *       data: { createUserPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateUserPreferenceMutation = (resolver: GraphQLResponseResolver<Types.CreateUserPreferenceMutation, Types.CreateUserPreferenceMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateUserPreferenceMutation, Types.CreateUserPreferenceMutationVariables>(
    'CreateUserPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUpdateUserPreferenceMutation(
 *   ({ query, variables }) => {
 *     const { rowId, patch } = variables;
 *     return HttpResponse.json({
 *       data: { updateUserPreference }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUpdateUserPreferenceMutation = (resolver: GraphQLResponseResolver<Types.UpdateUserPreferenceMutation, Types.UpdateUserPreferenceMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.UpdateUserPreferenceMutation, Types.UpdateUserPreferenceMutationVariables>(
    'UpdateUserPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteUserMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { deleteUser }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteUserMutation = (resolver: GraphQLResponseResolver<Types.DeleteUserMutation, Types.DeleteUserMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteUserMutation, Types.DeleteUserMutationVariables>(
    'DeleteUser',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCreateWebhookEndpointMutation(
 *   ({ query, variables }) => {
 *     const { organizationId, url, eventTypes } = variables;
 *     return HttpResponse.json({
 *       data: { createWebhookEndpoint }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCreateWebhookEndpointMutation = (resolver: GraphQLResponseResolver<Types.CreateWebhookEndpointMutation, Types.CreateWebhookEndpointMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.CreateWebhookEndpointMutation, Types.CreateWebhookEndpointMutationVariables>(
    'CreateWebhookEndpoint',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockDeleteWebhookEndpointMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { deleteWebhookEndpoint }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockDeleteWebhookEndpointMutation = (resolver: GraphQLResponseResolver<Types.DeleteWebhookEndpointMutation, Types.DeleteWebhookEndpointMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.DeleteWebhookEndpointMutation, Types.DeleteWebhookEndpointMutationVariables>(
    'DeleteWebhookEndpoint',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockRotateWebhookEndpointSecretMutation(
 *   ({ query, variables }) => {
 *     const { id } = variables;
 *     return HttpResponse.json({
 *       data: { rotateWebhookEndpointSecret }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockRotateWebhookEndpointSecretMutation = (resolver: GraphQLResponseResolver<Types.RotateWebhookEndpointSecretMutation, Types.RotateWebhookEndpointSecretMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.RotateWebhookEndpointSecretMutation, Types.RotateWebhookEndpointSecretMutationVariables>(
    'RotateWebhookEndpointSecret',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockSetWebhookEndpointEnabledMutation(
 *   ({ query, variables }) => {
 *     const { id, enabled } = variables;
 *     return HttpResponse.json({
 *       data: { setWebhookEndpointEnabled }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockSetWebhookEndpointEnabledMutation = (resolver: GraphQLResponseResolver<Types.SetWebhookEndpointEnabledMutation, Types.SetWebhookEndpointEnabledMutationVariables>, options?: RequestHandlerOptions) =>
  graphql.mutation<Types.SetWebhookEndpointEnabledMutation, Types.SetWebhookEndpointEnabledMutationVariables>(
    'SetWebhookEndpointEnabled',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockTaskAttachmentsQuery(
 *   ({ query, variables }) => {
 *     const { taskId } = variables;
 *     return HttpResponse.json({
 *       data: { attachments }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockTaskAttachmentsQuery = (resolver: GraphQLResponseResolver<Types.TaskAttachmentsQuery, Types.TaskAttachmentsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.TaskAttachmentsQuery, Types.TaskAttachmentsQueryVariables>(
    'TaskAttachments',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockCalendarFeedQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { calendarFeed }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockCalendarFeedQuery = (resolver: GraphQLResponseResolver<Types.CalendarFeedQuery, Types.CalendarFeedQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.CalendarFeedQuery, Types.CalendarFeedQueryVariables>(
    'CalendarFeed',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMyCalendarFeedQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { myCalendarFeed }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMyCalendarFeedQuery = (resolver: GraphQLResponseResolver<Types.MyCalendarFeedQuery, Types.MyCalendarFeedQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.MyCalendarFeedQuery, Types.MyCalendarFeedQueryVariables>(
    'MyCalendarFeed',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockMyCalendarTasksQuery(
 *   ({ query, variables }) => {
 *     const { organizationId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { tasks }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockMyCalendarTasksQuery = (resolver: GraphQLResponseResolver<Types.MyCalendarTasksQuery, Types.MyCalendarTasksQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.MyCalendarTasksQuery, Types.MyCalendarTasksQueryVariables>(
    'MyCalendarTasks',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockColumnsQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { columns }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockColumnsQuery = (resolver: GraphQLResponseResolver<Types.ColumnsQuery, Types.ColumnsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ColumnsQuery, Types.ColumnsQueryVariables>(
    'Columns',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockPostEmojisQuery(
 *   ({ query, variables }) => {
 *     const { postId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { emojis, users }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockPostEmojisQuery = (resolver: GraphQLResponseResolver<Types.PostEmojisQuery, Types.PostEmojisQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.PostEmojisQuery, Types.PostEmojisQueryVariables>(
    'PostEmojis',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserEmojisQuery(
 *   ({ query, variables }) => {
 *     const { postId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { emojis }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUserEmojisQuery = (resolver: GraphQLResponseResolver<Types.UserEmojisQuery, Types.UserEmojisQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UserEmojisQuery, Types.UserEmojisQueryVariables>(
    'UserEmojis',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockLabelsQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { labels }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockLabelsQuery = (resolver: GraphQLResponseResolver<Types.LabelsQuery, Types.LabelsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.LabelsQuery, Types.LabelsQueryVariables>(
    'Labels',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockWorkspaceLabelsQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { labels }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockWorkspaceLabelsQuery = (resolver: GraphQLResponseResolver<Types.WorkspaceLabelsQuery, Types.WorkspaceLabelsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.WorkspaceLabelsQuery, Types.WorkspaceLabelsQueryVariables>(
    'WorkspaceLabels',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockLinkPreviewQuery(
 *   ({ query, variables }) => {
 *     const { url } = variables;
 *     return HttpResponse.json({
 *       data: { linkPreview }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockLinkPreviewQuery = (resolver: GraphQLResponseResolver<Types.LinkPreviewQuery, Types.LinkPreviewQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.LinkPreviewQuery, Types.LinkPreviewQueryVariables>(
    'LinkPreview',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockNotificationPreferenceQuery(
 *   ({ query, variables }) => {
 *     const { userId } = variables;
 *     return HttpResponse.json({
 *       data: { notificationPreferenceByUserId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockNotificationPreferenceQuery = (resolver: GraphQLResponseResolver<Types.NotificationPreferenceQuery, Types.NotificationPreferenceQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.NotificationPreferenceQuery, Types.NotificationPreferenceQueryVariables>(
    'NotificationPreference',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectProductGrantsQuery(
 *   ({ query, variables }) => {
 *     const { projectId } = variables;
 *     return HttpResponse.json({
 *       data: { projectProductGrants }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectProductGrantsQuery = (resolver: GraphQLResponseResolver<Types.ProjectProductGrantsQuery, Types.ProjectProductGrantsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectProductGrantsQuery, Types.ProjectProductGrantsQueryVariables>(
    'ProjectProductGrants',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectColumnsQuery(
 *   ({ query, variables }) => {
 *     const { organizationId, search } = variables;
 *     return HttpResponse.json({
 *       data: { projectColumns }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectColumnsQuery = (resolver: GraphQLResponseResolver<Types.ProjectColumnsQuery, Types.ProjectColumnsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectColumnsQuery, Types.ProjectColumnsQueryVariables>(
    'ProjectColumns',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectQuery(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { project }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectQuery = (resolver: GraphQLResponseResolver<Types.ProjectQuery, Types.ProjectQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectQuery, Types.ProjectQueryVariables>(
    'Project',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectBySlugQuery(
 *   ({ query, variables }) => {
 *     const { slug, organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { projectBySlugAndOrganizationId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectBySlugQuery = (resolver: GraphQLResponseResolver<Types.ProjectBySlugQuery, Types.ProjectBySlugQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectBySlugQuery, Types.ProjectBySlugQueryVariables>(
    'ProjectBySlug',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectsQuery(
 *   ({ query, variables }) => {
 *     const { organizationId, search, userId } = variables;
 *     return HttpResponse.json({
 *       data: { projects }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectsQuery = (resolver: GraphQLResponseResolver<Types.ProjectsQuery, Types.ProjectsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectsQuery, Types.ProjectsQueryVariables>(
    'Projects',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockProjectsSidebarQuery(
 *   ({ query, variables }) => {
 *     const { organizationId, userId } = variables;
 *     return HttpResponse.json({
 *       data: { projects }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockProjectsSidebarQuery = (resolver: GraphQLResponseResolver<Types.ProjectsSidebarQuery, Types.ProjectsSidebarQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ProjectsSidebarQuery, Types.ProjectsSidebarQueryVariables>(
    'ProjectsSidebar',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockSettingByOrganizationIdQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { settingByOrganizationId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockSettingByOrganizationIdQuery = (resolver: GraphQLResponseResolver<Types.SettingByOrganizationIdQuery, Types.SettingByOrganizationIdQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.SettingByOrganizationIdQuery, Types.SettingByOrganizationIdQueryVariables>(
    'SettingByOrganizationId',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockTaskQuery(
 *   ({ query, variables }) => {
 *     const { rowId } = variables;
 *     return HttpResponse.json({
 *       data: { task }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockTaskQuery = (resolver: GraphQLResponseResolver<Types.TaskQuery, Types.TaskQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.TaskQuery, Types.TaskQueryVariables>(
    'Task',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockTaskActivityQuery(
 *   ({ query, variables }) => {
 *     const { taskId } = variables;
 *     return HttpResponse.json({
 *       data: { taskActivity }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockTaskActivityQuery = (resolver: GraphQLResponseResolver<Types.TaskActivityQuery, Types.TaskActivityQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.TaskActivityQuery, Types.TaskActivityQueryVariables>(
    'TaskActivity',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockTaskByNumberQuery(
 *   ({ query, variables }) => {
 *     const { projectId, number } = variables;
 *     return HttpResponse.json({
 *       data: { taskByProjectIdAndNumber }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockTaskByNumberQuery = (resolver: GraphQLResponseResolver<Types.TaskByNumberQuery, Types.TaskByNumberQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.TaskByNumberQuery, Types.TaskByNumberQueryVariables>(
    'TaskByNumber',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockTasksQuery(
 *   ({ query, variables }) => {
 *     const { projectId, search, assignees, labels, priorities, first, after } = variables;
 *     return HttpResponse.json({
 *       data: { tasks }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockTasksQuery = (resolver: GraphQLResponseResolver<Types.TasksQuery, Types.TasksQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.TasksQuery, Types.TasksQueryVariables>(
    'Tasks',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockApiTokensQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { apiTokens }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockApiTokensQuery = (resolver: GraphQLResponseResolver<Types.ApiTokensQuery, Types.ApiTokensQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ApiTokensQuery, Types.ApiTokensQueryVariables>(
    'ApiTokens',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserPreferencesQuery(
 *   ({ query, variables }) => {
 *     const { userId, projectId } = variables;
 *     return HttpResponse.json({
 *       data: { userPreferenceByUserIdAndProjectId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUserPreferencesQuery = (resolver: GraphQLResponseResolver<Types.UserPreferencesQuery, Types.UserPreferencesQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UserPreferencesQuery, Types.UserPreferencesQueryVariables>(
    'UserPreferences',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockObserverQuery(
 *   ({ query, variables }) => {
 *     return HttpResponse.json({
 *       data: { observer }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockObserverQuery = (resolver: GraphQLResponseResolver<Types.ObserverQuery, Types.ObserverQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.ObserverQuery, Types.ObserverQueryVariables>(
    'Observer',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserQuery(
 *   ({ query, variables }) => {
 *     const { userId } = variables;
 *     return HttpResponse.json({
 *       data: { user }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUserQuery = (resolver: GraphQLResponseResolver<Types.UserQuery, Types.UserQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UserQuery, Types.UserQueryVariables>(
    'User',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockUserByIdentityProviderIdQuery(
 *   ({ query, variables }) => {
 *     const { identityProviderId } = variables;
 *     return HttpResponse.json({
 *       data: { userByIdentityProviderId }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockUserByIdentityProviderIdQuery = (resolver: GraphQLResponseResolver<Types.UserByIdentityProviderIdQuery, Types.UserByIdentityProviderIdQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.UserByIdentityProviderIdQuery, Types.UserByIdentityProviderIdQueryVariables>(
    'UserByIdentityProviderId',
    resolver,
    options
  )

/**
 * @param resolver A function that accepts [resolver arguments](https://mswjs.io/docs/api/graphql#resolver-argument) and must always return the instruction on what to do with the intercepted request. ([see more](https://mswjs.io/docs/concepts/response-resolver#resolver-instructions))
 * @param options Options object to customize the behavior of the mock. ([see more](https://mswjs.io/docs/api/graphql#handler-options))
 * @see https://mswjs.io/docs/basics/response-resolver
 * @example
 * mockWebhookEndpointsQuery(
 *   ({ query, variables }) => {
 *     const { organizationId } = variables;
 *     return HttpResponse.json({
 *       data: { webhookEndpoints }
 *     })
 *   },
 *   requestOptions
 * )
 */
export const mockWebhookEndpointsQuery = (resolver: GraphQLResponseResolver<Types.WebhookEndpointsQuery, Types.WebhookEndpointsQueryVariables>, options?: RequestHandlerOptions) =>
  graphql.query<Types.WebhookEndpointsQuery, Types.WebhookEndpointsQueryVariables>(
    'WebhookEndpoints',
    resolver,
    options
  )
