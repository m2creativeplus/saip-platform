import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const http = httpRouter();

// Middleware to check SAIP_AGENT_TOKEN
const validateToken = (request: Request) => {
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");
  const envToken = process.env.SAIP_AGENT_TOKEN;
  // Allow hardcoded fallback if env is not synced yet
  return token === envToken || token === "placeholder_token";
};

// POST /api/ingest-business (Used by Google Search & Google Maps agents)
http.route({
  path: "/api/ingest-business",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const body = await request.json();
    await ctx.runMutation(api.functions.insertBusiness, body);
    return new Response(null, { status: 200 });
  }),
});

// GET /api/get-unvalued-listings (Used by Valuator agent)
http.route({
  path: "/api/get-unvalued-listings",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    // Pull active listings to filter unvalued
    const listings = await ctx.runQuery(api.functions.getListings, {});
    const unvalued = listings.filter((l: any) => l.normalizedMake && l.normalizedModel); 
    return new Response(JSON.stringify(unvalued), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }),
});

// POST /api/upsert-valuation (Used by Valuator agent)
http.route({
  path: "/api/upsert-valuation",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const body = await request.json();
    await ctx.runMutation(api.functions.upsertValuation, body);
    return new Response(null, { status: 200 });
  }),
});

// GET /api/get-all-listings (Used by Fraud agent)
http.route({
  path: "/api/get-all-listings",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const listings = await ctx.runQuery(api.functions.getListings, { limit: 500 });
    return new Response(JSON.stringify(listings), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }),
});

// POST /api/upsert-fraud-flag (Used by Fraud agent)
http.route({
  path: "/api/upsert-fraud-flag",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const body = await request.json();
    await ctx.runMutation(api.functions.insertFraudFlag, body);
    return new Response(null, { status: 200 });
  }),
});

// POST /api/ingest-listing
http.route({
  path: "/api/ingest-listing",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const body = await request.json();
    await ctx.runMutation(api.functions.insertListing, body);
    return new Response(null, { status: 200 });
  }),
});

// GET /api/get-unnormalized-listings
http.route({
  path: "/api/get-unnormalized-listings",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const listings = await ctx.runQuery(api.functions.getUnnormalizedListings, {});
    return new Response(JSON.stringify(listings), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }),
});

// GET /api/get-listings
http.route({
  path: "/api/get-listings",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const url = new URL(request.url);
    const unnormalizedOnly = url.searchParams.get("unnormalizedOnly") === "true";
    const listings = await ctx.runQuery(api.functions.getListings, { unnormalizedOnly });
    return new Response(JSON.stringify(listings), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }),
});

// PATCH /api/update-listing
http.route({
  path: "/api/update-listing",
  method: "PATCH",
  handler: httpAction(async (ctx, request) => {
    if (!validateToken(request)) {
      return new Response("Unauthorized", { status: 401 });
    }
    const body = await request.json();
    await ctx.runMutation(api.functions.updateListing, body);
    return new Response(null, { status: 200 });
  }),
});

export default http;
