import { 
  type User, 
  type InsertUser, 
  type Campaign, 
  type InsertCampaign,
  type VaccinationRecord,
  type InsertVaccinationRecord,
  users,
  campaigns,
  vaccinationRecords
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined>;
  deleteCampaign(id: string): Promise<boolean>;
  
  getVaccinationRecords(campaignId?: string): Promise<VaccinationRecord[]>;
  createVaccinationRecord(record: InsertVaccinationRecord): Promise<VaccinationRecord>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getCampaigns(): Promise<Campaign[]> {
    return db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || undefined;
  }

  async createCampaign(campaign: InsertCampaign): Promise<Campaign> {
    const [created] = await db.insert(campaigns).values({
      name: campaign.name,
      region: campaign.region,
      country: campaign.country,
      vaccineType: campaign.vaccineType,
      targetPopulation: campaign.targetPopulation,
      startDate: campaign.startDate,
      endDate: campaign.endDate || null,
      status: campaign.status || "active",
      description: campaign.description || null,
    }).returning();
    return created;
  }

  async updateCampaign(id: string, campaign: Partial<InsertCampaign>): Promise<Campaign | undefined> {
    const updateData: Record<string, unknown> = {};
    
    if (campaign.name !== undefined) updateData.name = campaign.name;
    if (campaign.region !== undefined) updateData.region = campaign.region;
    if (campaign.country !== undefined) updateData.country = campaign.country;
    if (campaign.vaccineType !== undefined) updateData.vaccineType = campaign.vaccineType;
    if (campaign.targetPopulation !== undefined) updateData.targetPopulation = campaign.targetPopulation;
    if (campaign.startDate !== undefined) updateData.startDate = campaign.startDate;
    if (campaign.endDate !== undefined) updateData.endDate = campaign.endDate || null;
    if (campaign.status !== undefined) updateData.status = campaign.status;
    if (campaign.description !== undefined) updateData.description = campaign.description || null;

    const [updated] = await db
      .update(campaigns)
      .set(updateData)
      .where(eq(campaigns.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteCampaign(id: string): Promise<boolean> {
    const result = await db.delete(campaigns).where(eq(campaigns.id, id)).returning();
    return result.length > 0;
  }

  async getVaccinationRecords(campaignId?: string): Promise<VaccinationRecord[]> {
    if (campaignId) {
      return db.select().from(vaccinationRecords)
        .where(eq(vaccinationRecords.campaignId, campaignId))
        .orderBy(desc(vaccinationRecords.createdAt));
    }
    return db.select().from(vaccinationRecords).orderBy(desc(vaccinationRecords.createdAt));
  }

  async createVaccinationRecord(record: InsertVaccinationRecord): Promise<VaccinationRecord> {
    const [created] = await db.insert(vaccinationRecords).values({
      campaignId: record.campaignId,
      date: record.date,
      location: record.location,
      dosesGiven: record.dosesGiven,
      healthcareWorkers: record.healthcareWorkers,
      notes: record.notes || null,
    }).returning();
    
    await db.update(campaigns)
      .set({
        dosesAdministered: sql`${campaigns.dosesAdministered} + ${record.dosesGiven}`
      })
      .where(eq(campaigns.id, record.campaignId));
    
    return created;
  }
}

export const storage = new DatabaseStorage();
