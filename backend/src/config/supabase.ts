import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { logger } from "../utils/logger.js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY;

logger.info(`Supabase URL: ${supabaseUrl ? "Loaded" : "Missing"}`);
logger.info(`Supabase Service Key: ${supabaseServiceRoleKey ? "Loaded" : "Missing"}`);

if (!supabaseUrl) {
  throw new Error(
    "Missing SUPABASE_URL environment variable"
  );
}

if (!supabaseServiceRoleKey) {
  throw new Error(
    "Missing SUPABASE_SERVICE_ROLE_KEY environment variable"
  );
}

export const supabase = createClient(
  supabaseUrl,
  supabaseServiceRoleKey
);