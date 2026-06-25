
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const getEnv = (key: string): string => {
  if (typeof Deno !== "undefined" && Deno?.env?.get) {
    const value = Deno.env.get(key);
    if (!value) throw new Error(`Missing environment variable: ${key}`);
    return value;
  }
  if (typeof process !== "undefined" && process?.env) {
    const value = process.env[key];
    if (!value) throw new Error(`Missing environment variable: ${key}`);
    return value;
  }
  throw new Error(`Unable to read environment variable: ${key}`);
};

let cachedClient: any = null;

const client = () => {
  if (!cachedClient) {
    try {
      cachedClient = createClient(
        getEnv("SUPABASE_URL"),
        getEnv("SUPABASE_SERVICE_ROLE_KEY")
      );
    } catch (error) {
      console.error("Failed to create Supabase client:", error);
      throw new Error("Database connection failed");
    }
  }
  return cachedClient;
};

// Set stores a key-value pair in the database.
export const set = async (key: string, value: unknown): Promise<void> => {
  if (!key || typeof key !== "string") throw new Error("Invalid key");
  if (value === undefined) throw new Error("Value cannot be undefined");

  try {
    const supabase = client();
    const { error } = await supabase
      .from("kv_store_efee8da7")
      .upsert({ key, value });
    if (error) throw new Error(`Database error: ${error.message}`);
  } catch (err) {
    console.error(`Failed to set key ${key}:`, err);
    throw err;
  }
};

// Get retrieves a key-value pair from the database.
export const get = async (key: string): Promise<unknown> => {
  if (!key || typeof key !== "string") throw new Error("Invalid key");

  try {
    const supabase = client();
    const { data, error } = await supabase
      .from("kv_store_efee8da7")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error) throw new Error(`Database error: ${error.message}`);
    return data?.value ?? null;
  } catch (err) {
    console.error(`Failed to get key ${key}:`, err);
    throw err;
  }
};

// Delete deletes a key-value pair from the database.
export const del = async (key: string): Promise<void> => {
  if (!key || typeof key !== "string") throw new Error("Invalid key");

  try {
    const supabase = client();
    const { error } = await supabase
      .from("kv_store_efee8da7")
      .delete()
      .eq("key", key);
    if (error) throw new Error(`Database error: ${error.message}`);
  } catch (err) {
    console.error(`Failed to delete key ${key}:`, err);
    throw err;
  }
};

// Sets multiple key-value pairs in the database.
export const mset = async (
  keys: string[],
  values: unknown[]
): Promise<void> => {
  if (!Array.isArray(keys) || !Array.isArray(values))
    throw new Error("Keys and values must be arrays");
  if (keys.length !== values.length)
    throw new Error("Keys and values must have same length");
  if (keys.length === 0)
    throw new Error("At least one key-value pair required");

  try {
    const supabase = client();
    const payload = keys.map((k, i) => ({ key: k, value: values[i] }));
    const { error } = await supabase
      .from("kv_store_efee8da7")
      .upsert(payload);
    if (error) throw new Error(`Database error: ${error.message}`);
  } catch (err) {
    console.error("Failed to mset:", err);
    throw err;
  }
};

// Gets multiple key-value pairs from the database.
export const mget = async (keys: string[]): Promise<unknown[]> => {
  if (!Array.isArray(keys) || keys.length === 0)
    throw new Error("Keys must be non-empty array");

  try {
    const supabase = client();
    const { data, error } = await supabase
      .from("kv_store_efee8da7")
      .select("value")
      .in("key", keys);
    if (error) throw new Error(`Database error: ${error.message}`);
    return data?.map((d) => d.value) ?? [];
  } catch (err) {
    console.error("Failed to mget:", err);
    throw err;
  }
};

// Deletes multiple key-value pairs from the database.
export const mdel = async (keys: string[]): Promise<void> => {
  if (!Array.isArray(keys) || keys.length === 0)
    throw new Error("Keys must be non-empty array");

  try {
    const supabase = client();
    const { error } = await supabase
      .from("kv_store_efee8da7")
      .delete()
      .in("key", keys);
    if (error) throw new Error(`Database error: ${error.message}`);
  } catch (err) {
    console.error("Failed to mdel:", err);
    throw err;
  }
};

// Search for key-value pairs by prefix.
export const getByPrefix = async (prefix: string): Promise<unknown[]> => {
  if (!prefix || typeof prefix !== "string")
    throw new Error("Prefix must be a non-empty string");

  try {
    const supabase = client();
    const { data, error } = await supabase
      .from("kv_store_efee8da7")
      .select("key, value")
      .like("key", prefix + "%");
    if (error) throw new Error(`Database error: ${error.message}`);
    return data?.map((d) => d.value) ?? [];
  } catch (err) {
    console.error(`Failed to get by prefix ${prefix}:`, err);
    throw err;
  }
};