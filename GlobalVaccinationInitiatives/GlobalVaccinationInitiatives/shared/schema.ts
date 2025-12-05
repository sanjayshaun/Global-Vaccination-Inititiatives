import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  region: text("region").notNull(),
  country: text("country").notNull(),
  vaccineType: text("vaccine_type").notNull(),
  targetPopulation: integer("target_population").notNull(),
  dosesAdministered: integer("doses_administered").notNull().default(0),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  status: text("status").notNull().default("active"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const vaccinationRecords = pgTable("vaccination_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  campaignId: varchar("campaign_id").notNull().references(() => campaigns.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  location: text("location").notNull(),
  dosesGiven: integer("doses_given").notNull(),
  healthcareWorkers: integer("healthcare_workers").notNull().default(1),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const campaignsRelations = relations(campaigns, ({ many }) => ({
  records: many(vaccinationRecords),
}));

export const vaccinationRecordsRelations = relations(vaccinationRecords, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [vaccinationRecords.campaignId],
    references: [campaigns.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  dosesAdministered: true,
}).extend({
  name: z.string().min(1, "Campaign name is required"),
  region: z.string().min(1, "Region is required"),
  country: z.string().min(1, "Country is required"),
  vaccineType: z.string().min(1, "Vaccine type is required"),
  targetPopulation: z.number().min(1, "Target population must be at least 1"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  status: z.enum(["active", "completed", "paused", "planned"]).default("active"),
  description: z.string().optional(),
});

export const insertVaccinationRecordSchema = createInsertSchema(vaccinationRecords).omit({
  id: true,
  createdAt: true,
}).extend({
  campaignId: z.string().min(1, "Campaign is required"),
  date: z.string().min(1, "Date is required"),
  location: z.string().min(1, "Location is required"),
  dosesGiven: z.number().min(1, "Doses given must be at least 1"),
  healthcareWorkers: z.number().min(1, "At least 1 healthcare worker required"),
  notes: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;
export type InsertVaccinationRecord = z.infer<typeof insertVaccinationRecordSchema>;
export type VaccinationRecord = typeof vaccinationRecords.$inferSelect;
