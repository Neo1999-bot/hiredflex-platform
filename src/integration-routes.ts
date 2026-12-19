import { createHash, timingSafeEqual } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import type { FastifyInstance, FastifyRequest } from "fastify";
import { ApiError } from "./api/errors.js";
import type { Database } from "./db/client.js";
import { vacancies } from "./db/schema/index.js";

type VacancyQuery = {
  limit?: number;
  offset?: number;
};

const vacancyQuerySchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    limit: { type: "integer", minimum: 1, maximum: 100, default: 25 },
    offset: { type: "integer", minimum: 0, maximum: 10000, default: 0 },
  },
};

function requireIntegrationKey(
  request: FastifyRequest,
  expectedKey: string | undefined,
): void {
  if (!expectedKey || expectedKey.length < 32) {
    throw new ApiError(503, "INTEGRATION_UNAVAILABLE");
  }

  const match = /^Bearer ([A-Za-z0-9_-]+)$/.exec(
    request.headers.authorization ?? "",
  );
  if (!match) throw new ApiError(401, "UNAUTHENTICATED");

  const token = match[1];
  if (!token) throw new ApiError(401, "UNAUTHENTICATED");

  const suppliedDigest = createHash("sha256").update(token).digest();
  const expectedDigest = createHash("sha256").update(expectedKey).digest();
  if (!timingSafeEqual(suppliedDigest, expectedDigest)) {
    throw new ApiError(401, "UNAUTHENTICATED");
  }
}

export function registerIntegrationRoutes(
  app: FastifyInstance,
  db: Database,
  integrationApiKey?: string,
): void {
  app.get<{ Querystring: VacancyQuery }>(
    "/integrations/v1/vacancies",
    {
      preValidation: async (request) => {
        if (
          Object.keys(request.query).some(
            (key) => !["limit", "offset"].includes(key),
          )
        ) {
          throw new ApiError(400, "INVALID_REQUEST");
        }
      },
      schema: { querystring: vacancyQuerySchema },
      preHandler: async (request) =>
        requireIntegrationKey(request, integrationApiKey),
    },
    async (request) => {
      const limit = request.query.limit ?? 25;
      const offset = request.query.offset ?? 0;
      const items = await db
        .select({
          id: vacancies.id,
          title: vacancies.title,
          description: vacancies.description,
          location: vacancies.location,
          createdAt: vacancies.createdAt,
        })
        .from(vacancies)
        .where(eq(vacancies.status, "OPEN"))
        .orderBy(desc(vacancies.createdAt))
        .limit(limit)
        .offset(offset);

      return {
        items,
        pagination: { limit, offset, returned: items.length },
      };
    },
  );
}
