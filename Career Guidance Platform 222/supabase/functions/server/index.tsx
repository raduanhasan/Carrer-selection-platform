import { Hono } from "https://deno.land/x/hono@v4/mod.ts";
import { cors } from "https://deno.land/x/hono@v4/middleware/cors/index.ts";
import { logger } from "https://deno.land/x/hono@v4/middleware/logger/index.ts";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const PORT = parseInt(Deno.env.get("PORT") || "3000");

// Enable logger middleware
app.use("*", logger((str) => console.log(str)));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Error handling middleware
app.use("*", async (c, next) => {
  try {
    await next();
  } catch (error) {
    console.error("Error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return c.json({ error: message, status: "error" }, 500);
  }
});

// Health check endpoint
app.get("/make-server-efee8da7/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// GET - Retrieve a value by key
app.get("/api/kv/:key", async (c) => {
  try {
    const key = c.req.param("key");
    if (!key) return c.json({ error: "Key is required" }, 400);
    
    const value = await kv.get(key);
    return c.json({ key, value, found: value !== null });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to get value";
    return c.json({ error: message }, 500);
  }
});

// POST - Store a key-value pair
app.post("/api/kv", async (c) => {
  try {
    const body = await c.req.json();
    const { key, value } = body;
    
    if (!key) return c.json({ error: "Key is required" }, 400);
    if (value === undefined) return c.json({ error: "Value is required" }, 400);
    
    await kv.set(key, value);
    return c.json({ key, value, status: "stored" }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to store value";
    return c.json({ error: message }, 500);
  }
});

// PUT - Update a key-value pair (same as POST)
app.put("/api/kv/:key", async (c) => {
  try {
    const key = c.req.param("key");
    const body = await c.req.json();
    const { value } = body;
    
    if (!key) return c.json({ error: "Key is required" }, 400);
    if (value === undefined) return c.json({ error: "Value is required" }, 400);
    
    await kv.set(key, value);
    return c.json({ key, value, status: "updated" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update value";
    return c.json({ error: message }, 500);
  }
});

// DELETE - Delete a key-value pair
app.delete("/api/kv/:key", async (c) => {
  try {
    const key = c.req.param("key");
    if (!key) return c.json({ error: "Key is required" }, 400);
    
    await kv.del(key);
    return c.json({ key, status: "deleted" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete value";
    return c.json({ error: message }, 500);
  }
});

// POST - Store multiple key-value pairs
app.post("/api/kv/multi/set", async (c) => {
  try {
    const body = await c.req.json();
    const { keys, values } = body;
    
    if (!Array.isArray(keys) || !Array.isArray(values)) {
      return c.json({ error: "Keys and values must be arrays" }, 400);
    }
    if (keys.length !== values.length) {
      return c.json({ error: "Keys and values must have the same length" }, 400);
    }
    
    await kv.mset(keys, values);
    return c.json({ count: keys.length, status: "stored" }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to store values";
    return c.json({ error: message }, 500);
  }
});

// GET - Retrieve multiple values by keys
app.post("/api/kv/multi/get", async (c) => {
  try {
    const body = await c.req.json();
    const { keys } = body;
    
    if (!Array.isArray(keys) || keys.length === 0) {
      return c.json({ error: "Keys must be a non-empty array" }, 400);
    }
    
    const values = await kv.mget(keys);
    return c.json({ keys, values, count: values.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to retrieve values";
    return c.json({ error: message }, 500);
  }
});

// DELETE - Delete multiple key-value pairs
app.post("/api/kv/multi/delete", async (c) => {
  try {
    const body = await c.req.json();
    const { keys } = body;
    
    if (!Array.isArray(keys) || keys.length === 0) {
      return c.json({ error: "Keys must be a non-empty array" }, 400);
    }
    
    await kv.mdel(keys);
    return c.json({ count: keys.length, status: "deleted" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to delete values";
    return c.json({ error: message }, 500);
  }
});

// GET - Search by prefix
app.get("/api/kv/search/:prefix", async (c) => {
  try {
    const prefix = c.req.param("prefix");
    if (!prefix) return c.json({ error: "Prefix is required" }, 400);
    
    const values = await kv.getByPrefix(prefix);
    return c.json({ prefix, values, count: values.length });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to search";
    return c.json({ error: message }, 500);
  }
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: "Endpoint not found", path: c.req.path }, 404);
});

// Start the server
console.log(`Server starting on port ${PORT}...`);
Deno.serve({ port: PORT }, app.fetch);