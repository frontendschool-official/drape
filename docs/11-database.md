# Chapter 11: Database with Supabase + Drizzle

Supabase gives us Postgres, login and storage. Its official MCP server lets Claude look inside the database, **but**:

> Never connect the MCP server to production data. It is for development and testing.

## Safe MCP setup

```bash
claude mcp add --scope project --transport http supabase \
  "https://mcp.supabase.com/mcp?project_ref=<your-dev-project-ref>&read_only=true"
```

In this repo, [`.mcp.json`](../.mcp.json) reads the ref from the `SUPABASE_DEV_PROJECT_REF` environment variable.

- `project_ref`: the MCP can only see your **development** project.
- `read_only=true`: it can look, but not change anything.

## Schema changes go through code

1. Claude writes the schema with Drizzle: [`lib/db/schema.ts`](../lib/db/schema.ts).
2. Generate a migration and **read it** (it's plain SQL): [`drizzle/0000_init.sql`](../drizzle/0000_init.sql).

   ```bash
   npx drizzle-kit generate
   npx drizzle-kit migrate      # DATABASE_URL = development project
   ```

3. Seed products on the dev project: run [`drizzle/seed.sql`](../drizzle/seed.sql) in the Supabase SQL editor.
4. Ask Claude to check the result through the read-only MCP:

   ```
   List the tables and check them against docs/10-plan-the-backend.md.
   ```

The pages now read products through [`lib/catalog.ts`](../lib/catalog.ts). Without `DATABASE_URL` it falls back to the static catalogue, so the app still runs with no setup.

## Common mistake

Giving an agent write access to a production database. Dev project, read-only MCP, reviewed migrations.
