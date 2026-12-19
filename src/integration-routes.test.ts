import { afterEach, describe, expect, it } from "vitest";
import { buildApp } from "./app.js";
import type { Database } from "./db/client.js";

const apiKey = "a".repeat(43);
const sampleVacancies = [
  {
    id: "vacancy-open",
    title: "Support Specialist",
    description: "Customer support role",
    location: "Cape Town",
    createdAt: new Date("2026-12-01T00:00:00.000Z"),
    status: "OPEN",
    companyId: "private-company-id",
  },
  {
    id: "vacancy-closed",
    title: "Closed role",
    description: "Not available",
    location: "Durban",
    createdAt: new Date("2026-11-01T00:00:00.000Z"),
    status: "CLOSED",
    companyId: "private-company-id-2",
  },
];

type Projection = Record<string, unknown>;

function createDatabase(): Database {
  return {
    select: (projection: Projection) => ({
      from: () => ({
        where: () => ({
          orderBy: () => ({
            limit: (limit: number) => ({
              offset: async (offset: number) =>
                sampleVacancies
                  .filter((vacancy) => vacancy.status === "OPEN")
                  .slice(offset, offset + limit)
                  .map((vacancy) =>
                    Object.fromEntries(
                      Object.keys(projection).map((key) => [
                        key,
                        vacancy[key as keyof typeof vacancy],
                      ]),
                    ),
                  ),
            }),
          }),
        }),
      }),
    }),
  } as unknown as Database;
}

describe("limited integration vacancy API", () => {
  let closeApp: (() => Promise<void>) | undefined;

  afterEach(async () => {
    await closeApp?.();
    closeApp = undefined;
  });

  function createApp(integrationApiKey?: string) {
    const app = buildApp({
      db: createDatabase(),
      checkDatabase: async () => undefined,
      ...(integrationApiKey ? { integrationApiKey } : {}),
      logger: false,
    });
    closeApp = () => app.close();
    return app;
  }

  it("fails closed when the integration key is not configured", async () => {
    const response = await createApp().inject({
      method: "GET",
      url: "/integrations/v1/vacancies",
      headers: { authorization: `Bearer ${apiKey}` },
    });

    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({
      error: { code: "INTEGRATION_UNAVAILABLE" },
    });
  });

  it("rejects missing and incorrect bearer credentials", async () => {
    const app = createApp(apiKey);
    const missing = await app.inject({
      method: "GET",
      url: "/integrations/v1/vacancies",
    });
    const incorrect = await app.inject({
      method: "GET",
      url: "/integrations/v1/vacancies",
      headers: { authorization: `Bearer ${"b".repeat(43)}` },
    });

    expect(missing.statusCode).toBe(401);
    expect(incorrect.statusCode).toBe(401);
  });

  it("returns only paginated open vacancy fields for a valid key", async () => {
    const response = await createApp(apiKey).inject({
      method: "GET",
      url: "/integrations/v1/vacancies?limit=1&offset=0",
      headers: { authorization: `Bearer ${apiKey}` },
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      items: [
        {
          id: "vacancy-open",
          title: "Support Specialist",
          description: "Customer support role",
          location: "Cape Town",
          createdAt: "2026-12-01T00:00:00.000Z",
        },
      ],
      pagination: { limit: 1, offset: 0, returned: 1 },
    });
  });

  it("rejects unknown query parameters", async () => {
    const response = await createApp(apiKey).inject({
      method: "GET",
      url: "/integrations/v1/vacancies?includeCandidates=true",
      headers: { authorization: `Bearer ${apiKey}` },
    });

    expect(response.statusCode).toBe(400);
  });
});
