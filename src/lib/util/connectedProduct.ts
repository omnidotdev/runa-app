/**
 * Copy for a first-party product connected to a project: what it may do there
 * and what disconnecting it means. Kept pure so the wording is unit-tested
 */

/** What a connected product does in the project, naming its column */
export const connectedProductSummary = (columnTitle: string | null): string =>
  columnTitle
    ? `Files tasks in ${columnTitle} for fixes that need a person, and comments on the tasks it filed.`
    : "Files tasks for fixes that need a person, and comments on the tasks it filed.";

/** Confirmation copy for disconnecting a product from a project */
export const disconnectProductCopy = (productName: string) => ({
  title: `Disconnect ${productName} from this project?`,
  description: `${productName} stops filing tasks here right away and can no longer comment on the tasks it filed. Those tasks stay in the project. To connect it again, reconnect the project from ${productName}.`,
});
