import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  datasource: {
    // Prisma CLI uses this URL for db push and migrations.
    // For Supabase, migrations should use the direct connection (DIRECT_URL).
    url: env("DIRECT_URL"),
  },
});
