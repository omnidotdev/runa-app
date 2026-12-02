import { describe, expect, it } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { computeQueryCost } from "@omnidotdev/providers/graphql-cost";
import { Kind, parse, visit } from "graphql";

import type {
  DocumentNode,
  FragmentDefinitionNode,
  OperationDefinitionNode,
} from "graphql";

/**
 * GraphQL query cost budget
 * runa-api rejects any operation whose cost exceeds its limit
 * before running it, so an over-budget document fails every time it is sent.
 * This prices every operation the app ships with the API's cost settings, so a
 * selection that grows past the budget fails here instead of breaking a page
 * in production
 */

/** Production limit (runa-api GRAPHQL_MAX_COMPLEXITY_COST) */
const MAX_COST = 1_700_000;

/** Largest `first`/`last` runa-api accepts */
const MAX_PAGE_SIZE = 100;

const graphqlDir = join(import.meta.dir, "../../lib/graphql");

const definitions = readdirSync(graphqlDir, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".graphql"))
  .flatMap(
    (file) => parse(readFileSync(join(graphqlDir, file), "utf8")).definitions,
  );

const fragments = new Map(
  definitions
    .filter(
      (d): d is FragmentDefinitionNode => d.kind === Kind.FRAGMENT_DEFINITION,
    )
    .map((d) => [d.name.value, d]),
);

const operations = definitions.filter(
  (d): d is OperationDefinitionNode => d.kind === Kind.OPERATION_DEFINITION,
);

/** An operation with the fragments it spreads, as one document */
const documentFor = (operation: OperationDefinitionNode): DocumentNode => {
  const used = new Map<string, FragmentDefinitionNode>();
  const collect = (node: OperationDefinitionNode | FragmentDefinitionNode) =>
    visit(node, {
      FragmentSpread(spread) {
        const fragment = fragments.get(spread.name.value);

        if (fragment && !used.has(fragment.name.value)) {
          used.set(fragment.name.value, fragment);
          collect(fragment);
        }
      },
    });

  collect(operation);

  return { kind: Kind.DOCUMENT, definitions: [operation, ...used.values()] };
};

/**
 * Cost runa-api assigns an operation sent with full pages: lists are priced at
 * the rows they read, `first`/`last` when written inline, else 100 (the most a
 * variable may ask for, and what a list given neither returns)
 */
const costOf = (operation: OperationDefinitionNode) =>
  computeQueryCost(documentFor(operation)) ?? Number.NaN;

/** `first`/`last` values written inline or as variable defaults */
const pageSizesIn = (operation: OperationDefinitionNode) => {
  const sizes: number[] = [];

  visit(documentFor(operation), {
    Argument(node) {
      if (
        (node.name.value === "first" || node.name.value === "last") &&
        node.value.kind === Kind.INT
      )
        sizes.push(Number(node.value.value));
    },
    VariableDefinition(node) {
      if (node.defaultValue?.kind === Kind.INT)
        sizes.push(Number(node.defaultValue.value));
    },
  });

  return sizes;
};

describe("GraphQL query cost", () => {
  it("finds the app's operations", () => {
    expect(operations.map((op) => op.name?.value)).toContain("Tasks");
  });

  for (const operation of operations) {
    it(`${operation.name?.value} fits runa-api's cost limit`, () => {
      expect(costOf(operation)).toBeLessThanOrEqual(MAX_COST);
    });

    it(`${operation.name?.value} pages at most ${MAX_PAGE_SIZE} rows`, () => {
      for (const size of pageSizesIn(operation))
        expect(size).toBeLessThanOrEqual(MAX_PAGE_SIZE);
    });
  }
});
