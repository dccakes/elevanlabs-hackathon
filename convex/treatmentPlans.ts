import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Validators for reuse
const treatmentPlanStatusValidator = v.union(
  v.literal("active"),
  v.literal("completed"),
  v.literal("cancelled"),
  v.literal("on_hold")
);

const treatmentPlanValidator = v.object({
  _id: v.id("treatmentPlans"),
  _creationTime: v.number(),
  patientId: v.id("patients"),
  name: v.string(),
  description: v.optional(v.string()),
  startDate: v.string(),
  endDate: v.optional(v.string()),
  status: treatmentPlanStatusValidator,
  createdBy: v.id("users"),
});

// ============================================================================
// QUERIES
// ============================================================================

/**
 * Get a single treatment plan by ID
 */
export const getById = query({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.union(treatmentPlanValidator, v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.treatmentPlanId);
  },
});

/**
 * List all treatment plans for a patient
 */
export const listByPatient = query({
  args: { patientId: v.id("patients") },
  returns: v.array(treatmentPlanValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patientId", (q) => q.eq("patientId", args.patientId))
      .collect();
  },
});

/**
 * List active treatment plans for a patient
 */
export const listActiveByPatient = query({
  args: { patientId: v.id("patients") },
  returns: v.array(treatmentPlanValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("treatmentPlans")
      .withIndex("by_patientId_and_status", (q) =>
        q.eq("patientId", args.patientId).eq("status", "active")
      )
      .collect();
  },
});

/**
 * List all treatment plans by status
 */
export const listByStatus = query({
  args: {
    status: treatmentPlanStatusValidator,
  },
  returns: v.array(treatmentPlanValidator),
  handler: async (ctx, args) => {
    return await ctx.db
      .query("treatmentPlans")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .collect();
  },
});

// ============================================================================
// MUTATIONS
// ============================================================================

/**
 * Create a new treatment plan
 */
export const create = mutation({
  args: {
    patientId: v.id("patients"),
    name: v.string(),
    description: v.optional(v.string()),
    startDate: v.string(),
    endDate: v.optional(v.string()),
    createdBy: v.id("users"),
  },
  returns: v.id("treatmentPlans"),
  handler: async (ctx, args) => {
    // Verify patient exists
    const patient = await ctx.db.get(args.patientId);
    if (!patient) {
      throw new Error("Patient not found");
    }
    // Verify user exists
    const user = await ctx.db.get(args.createdBy);
    if (!user) {
      throw new Error("User not found");
    }
    return await ctx.db.insert("treatmentPlans", {
      ...args,
      status: "active",
    });
  },
});

/**
 * Update a treatment plan
 */
export const update = mutation({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    status: v.optional(treatmentPlanStatusValidator),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const { treatmentPlanId, ...updates } = args;
    const plan = await ctx.db.get(treatmentPlanId);
    if (!plan) {
      throw new Error("Treatment plan not found");
    }
    await ctx.db.patch(treatmentPlanId, updates);
    return null;
  },
});

/**
 * Update treatment plan status
 */
export const updateStatus = mutation({
  args: {
    treatmentPlanId: v.id("treatmentPlans"),
    status: treatmentPlanStatusValidator,
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const plan = await ctx.db.get(args.treatmentPlanId);
    if (!plan) {
      throw new Error("Treatment plan not found");
    }
    await ctx.db.patch(args.treatmentPlanId, { status: args.status });
    return null;
  },
});

/**
 * Delete a treatment plan
 */
export const remove = mutation({
  args: { treatmentPlanId: v.id("treatmentPlans") },
  returns: v.null(),
  handler: async (ctx, args) => {
    const plan = await ctx.db.get(args.treatmentPlanId);
    if (!plan) {
      throw new Error("Treatment plan not found");
    }
    await ctx.db.delete(args.treatmentPlanId);
    return null;
  },
});

