import { requireAdmin } from "@/api/auth/require-admin";
import { execute, queryAll, queryOne } from "@/api/d1/api";
import { GIFT_CATEGORIES, Website } from "@/types/gift";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const COLUMNS = "id, name, category, url, description";

const WebsiteSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.enum(GIFT_CATEGORIES),
  url: z.string().min(1),
  description: z.string(),
});

const WebsiteIdSchema = z.object({ id: z.string().min(1) });

export const getWebsites = createServerFn({ method: "GET" }).handler(
  async () => {
    // rowid is insertion order, so new websites go at the end
    return queryAll<Website>(`SELECT ${COLUMNS} FROM websites ORDER BY rowid`);
  },
);

export const getWebsite = createServerFn({ method: "GET" })
  .inputValidator(WebsiteIdSchema)
  .handler(async ({ data }) => {
    const row = await queryOne<Website>(
      `SELECT ${COLUMNS} FROM websites WHERE id = ?`,
      [data.id],
    );
    // null = no such website, so callers can tell it apart from a failed query
    return row ?? null;
  });

export const createWebsite = createServerFn({ method: "POST" })
  .inputValidator(WebsiteSchema)
  .handler(async ({ data }) => {
    requireAdmin();
    await execute(`INSERT INTO websites (${COLUMNS}) VALUES (?, ?, ?, ?, ?)`, [
      data.id,
      data.name,
      data.category,
      data.url,
      data.description,
    ]);
    return data.id;
  });

const UpdateWebsiteSchema = z.object({
  id: z.string().min(1),
  updates: WebsiteSchema.omit({ id: true }),
});

export const updateWebsite = createServerFn({ method: "POST" })
  .inputValidator(UpdateWebsiteSchema)
  .handler(async ({ data }) => {
    requireAdmin();
    const { id, updates } = data;
    const result = await execute(
      `UPDATE websites SET name = ?, category = ?, url = ?, description = ? WHERE id = ?`,
      [updates.name, updates.category, updates.url, updates.description, id],
    );
    if (result.meta.changes === 0) throw new Error("Website not found");
    return { id, ...updates };
  });

export const deleteWebsite = createServerFn({ method: "POST" })
  .inputValidator(WebsiteIdSchema)
  .handler(async ({ data }) => {
    requireAdmin();
    await execute(`DELETE FROM websites WHERE id = ?`, [data.id]);
    return data.id;
  });
