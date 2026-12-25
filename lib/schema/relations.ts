import {
  type AnyRelations,
  defineRelations,
  defineRelationsPart,
} from "drizzle-orm";
import { authRelations, user } from "./auth-schema";
import * as schema from "./schema";
import { links, visitors } from "./schema";

type MergeTwoRelations<A extends AnyRelations, B extends AnyRelations> = {
  [K in keyof A | keyof B]: K extends keyof A
    ? K extends keyof B
      ? {
          table: B[K]["table"];
          name: B[K]["name"];
          relations: {
            [RK in
              | keyof A[K]["relations"]
              | keyof B[K]["relations"]]: RK extends keyof B[K]["relations"]
              ? B[K]["relations"][RK]
              : RK extends keyof A[K]["relations"]
                ? A[K]["relations"][RK]
                : never;
          };
        }
      : A[K]
    : K extends keyof B
      ? B[K]
      : never;
};

function mergeRelations<A extends AnyRelations, B extends AnyRelations>(
  a: A,
  b: B,
): MergeTwoRelations<A, B> {
  const merged: Record<string, AnyRelations[string]> = { ...a };
  for (const [tableName, config] of Object.entries(b)) {
    const existing = merged[tableName];
    merged[tableName] = existing
      ? {
          ...existing,
          ...config,
          relations: {
            ...existing.relations,
            ...config.relations,
          },
        }
      : config;
  }
  return merged as MergeTwoRelations<A, B>;
}

const baseRelations = defineRelations(schema);

export const appRelations = defineRelationsPart(
  { user, links, visitors },
  (r) => ({
    user: {
      links: r.many.links({
        from: r.user.id,
        to: r.links.userId,
      }),
    },
    links: {
      user: r.one.user({
        from: r.links.userId,
        to: r.user.id,
      }),
      visitors: r.many.visitors({
        from: r.links.id,
        to: r.visitors.linkId,
      }),
    },
    visitors: {
      link: r.one.links({
        from: r.visitors.linkId,
        to: r.links.id,
      }),
    },
  }),
);

export const relations = mergeRelations(
  mergeRelations(baseRelations, authRelations),
  appRelations,
);
